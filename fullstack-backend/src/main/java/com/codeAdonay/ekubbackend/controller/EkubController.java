package com.codeAdonay.ekubbackend.controller;

import com.codeAdonay.ekubbackend.Service.EkubService;
import com.codeAdonay.ekubbackend.exception.EkubUserNotFoundException;
import com.codeAdonay.ekubbackend.model.EkubUser;
import com.codeAdonay.ekubbackend.repository.EkubRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:3000")
public class EkubController {
    @Autowired
    private EkubRepository ekubRepository;

    @Autowired
    private EkubService ekubService;

    @PostMapping("/ekubuser")
    EkubUser newEkubUser(@RequestBody EkubUser newEkubUser) {
        return ekubRepository.save(newEkubUser);
    }

    @GetMapping("/ekubuser")
    List<EkubUser> getAllEkubUsers() {
        return ekubService.findEqubMembers();
    }

    @GetMapping("/ekubuser/{id}")
    EkubUser getEkubUserById(@PathVariable Long id) {
        return ekubRepository.findById(id)
                .orElseThrow(() -> new EkubUserNotFoundException(id));
    }

    @PutMapping("/ekubuser/{id}")
    EkubUser updateEkubUser(@RequestBody EkubUser newEkubUser, @PathVariable Long id) {
        return ekubRepository.findById(id)
                .map(ekubuser -> {
                    ekubuser.setFullName(newEkubUser.getFullName());
                    ekubuser.setMonthlyPay(newEkubUser.getMonthlyPay());
                    return ekubRepository.save(ekubuser);
                }).orElseThrow(() -> new EkubUserNotFoundException(id));
    }

    @DeleteMapping("/ekubuser/{id}")
    String deleteEkubMember(@PathVariable Long id) {
        if (!ekubRepository.existsById(id)) {
            throw new EkubUserNotFoundException(id);
        }
        ekubRepository.deleteById(id);
        return "Ekub Members id " + id + " has been deleted successfully";
    }
}
