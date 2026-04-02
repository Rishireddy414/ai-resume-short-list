package com.airesume.service;

import com.airesume.model.ShotListResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AiGenerationService {

    public ShotListResponse generateShotList(String extractedText, String targetSkills) {
        String name = extractName(extractedText);
        String role = extractRole(extractedText);

        // 1. Calculate Match Score (0-100)
        int score = calculateMatchScore(extractedText, targetSkills);

        // 2. Generate Short Summary
        String shortSummary = generateShortSummary(role, targetSkills, score);

        List<ShotListResponse.Shot> shots = new ArrayList<>();
        shots.add(new ShotListResponse.Shot("Intro Shot", 
            "Hi, I'm " + name + ", a passionate " + role + ". Let me walk you through my professional journey.", 
            "Selfie-style shot, smiling, looking directly into the camera. High energy."));
            
        String skillsText = (targetSkills != null && !targetSkills.trim().isEmpty()) 
            ? "I specialize in: " + targetSkills + ". These form the core of my technical expertise."
            : "I specialize in building robust applications, with a deep focus on core technologies found in modern software stacks.";
            
        String visualText = (targetSkills != null && !targetSkills.trim().isEmpty())
            ? "B-roll of computer screen showing code editor, overlaying keywords: " + targetSkills + "."
            : "B-roll of computer screen showing code editor, overlaying keywords like Java, React, SQL.";

        shots.add(new ShotListResponse.Shot("Skills Shot", skillsText, visualText));
            
        shots.add(new ShotListResponse.Shot("Projects Shot", 
            "Recently, I've worked on some challenging projects that really pushed the boundaries of what I can deliver.", 
            "Quick montage of project screenshots or diagrams."));
            
        shots.add(new ShotListResponse.Shot("Experience Shot", 
            "With over a few years of industry experience, I have developed a strong sense of ownership and problem-solving.", 
            "Professional background, perhaps a home office or a nice outdoor setting."));
            
        shots.add(new ShotListResponse.Shot("Achievements Shot", 
            "I'm proud of the impact I've made, including performance optimizations and successful product launches.", 
            "Close-up shot, confident posture. Graphical overlays for metrics."));
            
        shots.add(new ShotListResponse.Shot("Closing Shot", 
            "Thanks for watching! I'm looking forward to discussing how I can contribute to your team. Let's connect!", 
            "Waving at the camera, end screen showing LinkedIn profile or contact info."));

        return new ShotListResponse(name, role, shots, score, shortSummary);
    }

    private int calculateMatchScore(String text, String skills) {
        if (skills == null || skills.trim().isEmpty()) return 50; // Neutral score if no target skills
        
        String[] targetSkills = skills.toLowerCase().split("[,\\s]+");
        String lowerText = text.toLowerCase();
        
        long matches = java.util.Arrays.stream(targetSkills)
                .filter(s -> !s.isEmpty() && lowerText.contains(s))
                .count();
        
        int score = (int) ((double) matches / targetSkills.length * 100);
        return Math.min(100, Math.max(0, score));
    }

    private String generateShortSummary(String role, String skills, int score) {
        if (score > 80) {
            return "Highly qualified " + role + " with a stellar match for your target tech stack.";
        } else if (score > 50) {
            return "Strong " + role + " candidate showing solid background in key domains.";
        } else {
            return "Professional " + role + " with transferable skills and growth potential.";
        }
    }

    private String extractName(String text) {
        String name = text.split("\n")[0].trim();
        return name.length() > 50 ? "Candidate" : name;
    }

    private String extractRole(String text) {
        if (text.toLowerCase().contains("software engineer")) return "Software Engineer";
        if (text.toLowerCase().contains("developer")) return "Developer";
        if (text.toLowerCase().contains("manager")) return "Manager";
        return "Professional";
    }
}
