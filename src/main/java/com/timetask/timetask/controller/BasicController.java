package com.timetask.timetask.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class BasicController {

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("message", "Welcome to TimeTask!");
        return "landingPage/index";
    }

}
