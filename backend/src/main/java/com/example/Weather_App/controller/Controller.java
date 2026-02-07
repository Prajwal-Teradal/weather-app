package com.example.Weather_App.controller;

import com.example.Weather_App.dto.WeatherForeCast;
import com.example.Weather_App.dto.WeatherResponse;
import com.example.Weather_App.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/weather")
@CrossOrigin
public class Controller {
    @Autowired
    private WeatherService service;

    @Autowired
    Environment env;

    @GetMapping("/test")
    public String test() {
        return env.getProperty("weather.api.key");
    }

    @GetMapping("/{city}")
    public String getWeatherData(@PathVariable String city){

        return service.test();
    }
    @GetMapping("/my/{city}")
    public WeatherResponse getWeather(@PathVariable String city){

        return service.getData(city);
    }
    @GetMapping("/forecast")
    public WeatherForeCast getForecast(@RequestParam String city, @RequestParam int days){

        return service.getForecast(city, days);
    }
}
