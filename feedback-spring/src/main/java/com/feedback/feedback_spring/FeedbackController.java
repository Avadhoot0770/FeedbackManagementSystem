package com.feedback.feedback_spring;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class FeedbackController {

    @GetMapping("/")
    public String home() {
        return "✅ Feedback Spring Boot is running in Docker!";
    }
}
