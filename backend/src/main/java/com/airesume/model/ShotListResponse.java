package com.airesume.model;

import java.util.List;

public class ShotListResponse {
    private String name;
    private String role;
    private List<Shot> shots;
    private int score;
    private String shortSummary;

    public ShotListResponse() {}

    public ShotListResponse(String name, String role, List<Shot> shots, int score, String shortSummary) {
        this.name = name;
        this.role = role;
        this.shots = shots;
        this.score = score;
        this.shortSummary = shortSummary;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public List<Shot> getShots() { return shots; }
    public void setShots(List<Shot> shots) { this.shots = shots; }
    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }
    public String getShortSummary() { return shortSummary; }
    public void setShortSummary(String shortSummary) { this.shortSummary = shortSummary; }

    public static class Shot {
        private String title;
        private String script;
        private String visual;

        public Shot() {}
        public Shot(String title, String script, String visual) {
            this.title = title;
            this.script = script;
            this.visual = visual;
        }

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getScript() { return script; }
        public void setScript(String script) { this.script = script; }
        public String getVisual() { return visual; }
        public void setVisual(String visual) { this.visual = visual; }
    }
}
