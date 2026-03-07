package com.codeAdonay.ekubbackend.repository;

import com.codeAdonay.ekubbackend.model.EkubUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EkubRepository extends JpaRepository<EkubUser,Long> {

}
