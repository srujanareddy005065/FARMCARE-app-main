package com.farmcare.service;

import com.farmcare.dto.SoilRequest;
import com.farmcare.dto.SoilResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SoilService {

    public SoilResponse analyze(SoilRequest req) {
        List<String> recs = new ArrayList<>();
        List<String> crops = new ArrayList<>();

        String status;
        if (req.getPh() < 5.5) {
            status = "Acidic";
            recs.add("pH " + req.getPh() + " is acidic. Apply agricultural lime at 2-4 tonnes/hectare.");
        } else if (req.getPh() > 7.5) {
            status = "Alkaline";
            recs.add("pH " + req.getPh() + " is alkaline. Apply elemental sulfur at 250-500 kg/hectare.");
        } else {
            status = "Optimal";
            recs.add("pH " + req.getPh() + " is in the ideal range (5.5-7.5) for most crops.");
        }

        if (req.getNitrogen() < 20) {
            recs.add("Nitrogen is low (" + req.getNitrogen() + " mg/kg). Apply urea (46-0-0) at 100-150 kg/hectare.");
        } else if (req.getNitrogen() > 50) {
            recs.add("Nitrogen is high (" + req.getNitrogen() + " mg/kg). Reduce nitrogen inputs to prevent groundwater leaching.");
        } else {
            recs.add("Nitrogen (" + req.getNitrogen() + " mg/kg) is adequate.");
        }

        if (req.getPhosphorus() < 10) {
            recs.add("Phosphorus is low (" + req.getPhosphorus() + " mg/kg). Apply DAP fertilizer at 100 kg/hectare before sowing.");
        } else if (req.getPhosphorus() > 25) {
            recs.add("Phosphorus is high (" + req.getPhosphorus() + " mg/kg). Avoid additional phosphorus fertilizers this season.");
        } else {
            recs.add("Phosphorus (" + req.getPhosphorus() + " mg/kg) is adequate.");
        }

        if (req.getPotassium() < 100) {
            recs.add("Potassium is low (" + req.getPotassium() + " mg/kg). Apply MOP (0-0-60) at 50-100 kg/hectare.");
        } else if (req.getPotassium() > 200) {
            recs.add("Potassium is high (" + req.getPotassium() + " mg/kg). No potassium fertilizer needed.");
        } else {
            recs.add("Potassium (" + req.getPotassium() + " mg/kg) is adequate.");
        }

        if (req.getMoisture() < 20) {
            recs.add("Moisture is low (" + req.getMoisture() + "%). Irrigate immediately. Consider drip irrigation.");
        } else if (req.getMoisture() > 80) {
            recs.add("Soil is waterlogged (" + req.getMoisture() + "%). Install drainage channels or raised beds.");
        } else {
            recs.add("Moisture (" + req.getMoisture() + "%) is in the ideal range.");
        }

        double ph = req.getPh();
        double m = req.getMoisture();

        if (ph >= 5.5 && ph <= 6.5 && m >= 20 && m <= 70) {
            crops.addAll(List.of("Corn", "Wheat", "Beans", "Tomatoes", "Carrots"));
        }
        if (ph >= 6.0 && ph <= 7.0 && m >= 30 && m <= 70) {
            crops.addAll(List.of("Cotton", "Soybeans", "Sunflower", "Groundnut"));
        }
        if (ph >= 4.5 && ph < 5.5) {
            crops.addAll(List.of("Potatoes", "Sweet Potatoes", "Tea"));
        }
        if (ph > 7.0 && ph <= 8.0) {
            crops.addAll(List.of("Barley", "Sugar Beet", "Asparagus"));
        }
        if (crops.isEmpty()) {
            crops.add("Conditions need improvement before planting. Follow recommendations above.");
        }

        return new SoilResponse(status, recs, crops);
    }
}
