package com.airesume.model;

import java.util.List;

public class BulkShortlistResponse {
    private List<ShotListResponse> candidates;

    public BulkShortlistResponse() {}

    public BulkShortlistResponse(List<ShotListResponse> candidates) {
        this.candidates = candidates;
    }

    public List<ShotListResponse> getCandidates() {
        return candidates;
    }

    public void setCandidates(List<ShotListResponse> candidates) {
        this.candidates = candidates;
    }
}
