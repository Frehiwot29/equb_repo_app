package com.codeAdonay.ekubbackend.exception;

public class EkubUserNotFoundException extends RuntimeException {
    public EkubUserNotFoundException(Long id) {
        super("Could not found the ekub with id " + id);
    }

}
