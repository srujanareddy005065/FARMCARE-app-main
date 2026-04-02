package com.farmcare.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class PriceService {

    @Value("${price.api.url}")
    private String priceApiUrl;

    @Value("${price.api.key}")
    private String priceApiKey;

    private final RestTemplate restTemplate;

    public boolean isApiKeyConfigured() {
        return priceApiKey != null && !priceApiKey.isBlank() && !priceApiKey.equals("YOUR_DATAGOV_API_KEY_HERE");
    }

    public Map<?, ?> getPrice(String crop, String state, String district) {
        if (!isApiKeyConfigured()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "data.gov.in API key not configured. Register at https://data.gov.in and add your key to application.properties");
        }
        try {
            String url = UriComponentsBuilder.fromHttpUrl(priceApiUrl)
                    .queryParam("api-key", priceApiKey)
                    .queryParam("format", "json")
                    .queryParam("filters[commodity]", crop)
                    .queryParam("filters[state]", state)
                    .queryParam("filters[district]", district)
                    .queryParam("limit", 5)
                    .toUriString();
            return restTemplate.getForObject(url, Map.class);
        } catch (RestClientException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "Failed to fetch price data from data.gov.in: " + e.getMessage());
        }
    }
}
