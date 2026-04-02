package com.airesume.controller;

import com.airesume.model.ShotListResponse;
import com.airesume.service.AiGenerationService;
import com.airesume.service.FileExtractionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow requests from any origin for production deployment
public class ResumeController {

    @Autowired
    private FileExtractionService fileExtractionService;

    @Autowired
    private AiGenerationService aiGenerationService;

    @PostMapping("/upload")
    public ResponseEntity<?> uploadResumes(
            @RequestParam("files") MultipartFile[] files,
            @RequestParam(value = "skills", required = false) String skills) {
        
        if (files == null || files.length == 0) {
            return ResponseEntity.badRequest().body("Please upload at least one file.");
        }

        try {
            java.util.List<ShotListResponse> candidates = new java.util.ArrayList<>();

            for (MultipartFile file : files) {
                if (!file.isEmpty()) {
                    // 1. Extract text from file
                    String text = fileExtractionService.extractText(file);
                    
                    // 2. Generate shot list for candidate
                    ShotListResponse shotList = aiGenerationService.generateShotList(text, skills);
                    candidates.add(shotList);
                }
            }

            // 3. Sort candidates by match score descending
            candidates.sort((c1, c2) -> Integer.compare(c2.getScore(), c1.getScore()));

            // 4. Return structured JSON
            return ResponseEntity.ok(new com.airesume.model.BulkShortlistResponse(candidates));
            
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Error processing file: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("An unexpected error occurred: " + e.getMessage());
        }
    }
}
