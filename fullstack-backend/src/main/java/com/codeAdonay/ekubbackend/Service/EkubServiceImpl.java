package com.codeAdonay.ekubbackend.Service;

import com.codeAdonay.ekubbackend.model.EkubUser;
import com.codeAdonay.ekubbackend.repository.EkubRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EkubServiceImpl implements EkubService {
    @Autowired
    private EkubRepository ekubRepository;

    @Override
    public List<EkubUser> findEqubMembers() {
        return ekubRepository.findAll();
    }
}
