package com.documentvault.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.documentvault.backend.dto.CreateFamilyRequest;
import com.documentvault.backend.dto.InviteMemberRequest;
import com.documentvault.backend.entity.Family;
import com.documentvault.backend.entity.Invitation;
import com.documentvault.backend.service.FamilyService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/family")
@RequiredArgsConstructor
public class FamilyController {

    private final FamilyService familyService;

    @PostMapping("/create")
    public ResponseEntity<Family> createFamily(
            @RequestBody CreateFamilyRequest request,
            Authentication authentication) {

        Family family = familyService.createFamily(
                request,
                authentication.getName()
        );

        return ResponseEntity.ok(family);
    }

    @GetMapping("/members")
    public ResponseEntity<Family> getFamilyMembers(
            Authentication authentication) {

        Family family = familyService.getUserFamily(
                authentication.getName()
        );

        return ResponseEntity.ok(family);
    }

    @PostMapping("/invite")
    public ResponseEntity<Invitation> inviteMember(
            @RequestParam String familyId,
            @RequestBody InviteMemberRequest request,
            Authentication authentication) {

        Invitation invitation = familyService.inviteMember(
                familyId,
                authentication.getName(),
                request.getInviteeEmail()
        );

        return ResponseEntity.ok(invitation);
    }
    @DeleteMapping("/member/{id}")
public ResponseEntity<String> removeMember(
        @PathVariable String id,
        @RequestParam String familyId,
        Authentication authentication) {

    familyService.removeMember(
            familyId,
            authentication.getName(),
            id
    );

    return ResponseEntity.ok("Member removed successfully");
}
}