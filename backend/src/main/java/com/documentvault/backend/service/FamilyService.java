package com.documentvault.backend.service;
import java.time.LocalDateTime;
import java.util.List;
import com.documentvault.backend.entity.Invitation;
import com.documentvault.backend.repository.InvitationRepository;
import com.documentvault.backend.entity.Family;
import com.documentvault.backend.entity.FamilyMember;
import com.documentvault.backend.entity.FamilyRole;
import com.documentvault.backend.dto.CreateFamilyRequest;

import org.springframework.stereotype.Service;

import com.documentvault.backend.repository.FamilyRepository;
import com.documentvault.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FamilyService {

    private final FamilyRepository familyRepository;
    private final UserRepository userRepository;
    private final InvitationRepository invitationRepository;
    public Family createFamily(CreateFamilyRequest request, String userId) {

    FamilyMember head = new FamilyMember(
            userId,
            FamilyRole.HEAD,
            LocalDateTime.now()
    );

    Family family = Family.builder()
            .familyName(request.getFamilyName())
            .members(List.of(head))
            .createdAt(LocalDateTime.now())
            .updatedAt(LocalDateTime.now())
            .build();

    return familyRepository.save(family);
}
public Family getUserFamily(String userId) {

    return familyRepository.findByMembersUserId(userId)
            .orElseThrow(() -> new RuntimeException("User does not belong to a family"));
}
public Family getFamilyById(String familyId) {

    return familyRepository.findById(familyId)
            .orElseThrow(() -> new RuntimeException("Family not found"));
}
public Invitation inviteMember(String familyId, String userId, String inviteeEmail) {

    Family family = familyRepository.findById(familyId)
            .orElseThrow(() -> new RuntimeException("Family not found"));

    FamilyMember member = family.getMembers().stream()
            .filter(m -> m.getUserId().equals(userId))
            .findFirst()
            .orElseThrow(() -> new RuntimeException("User is not a family member"));

    if (member.getRole() != FamilyRole.HEAD) {
        throw new RuntimeException("Only family HEAD can invite members");
    }

    if (invitationRepository
            .existsByInviteeEmailAndFamilyIdAndStatus(
                    inviteeEmail,
                    familyId,
                    "PENDING")) {

        throw new RuntimeException("Invitation already pending");
    }

    Invitation invitation = Invitation.builder()
            .familyId(familyId)
            .invitedBy(userId)
            .inviteeEmail(inviteeEmail)
            .status("PENDING")
            .token(java.util.UUID.randomUUID().toString())
            .expiresAt(LocalDateTime.now().plusDays(7))
            .createdAt(LocalDateTime.now())
            .build();

    return invitationRepository.save(invitation);
}
public void removeMember(String familyId, String userId, String memberId) {

    Family family = familyRepository.findById(familyId)
            .orElseThrow(() -> new RuntimeException("Family not found"));

    FamilyMember requester = family.getMembers().stream()
            .filter(member -> member.getUserId().equals(userId))
            .findFirst()
            .orElseThrow(() -> new RuntimeException("User is not a family member"));

    if (requester.getRole() != FamilyRole.HEAD) {
        throw new RuntimeException("Only family HEAD can remove members");
    }

    if (userId.equals(memberId)) {
        throw new RuntimeException("HEAD cannot remove themselves");
    }

    boolean removed = family.getMembers()
            .removeIf(member -> member.getUserId().equals(memberId));

    if (!removed) {
        throw new RuntimeException("Member not found in family");
    }

    family.setUpdatedAt(LocalDateTime.now());

    familyRepository.save(family);
}
public boolean isFamilyMember(String familyId, String userId) {

    Family family = familyRepository.findById(familyId)
            .orElseThrow(() -> new RuntimeException("Family not found"));

    return family.getMembers().stream()
            .anyMatch(member -> member.getUserId().equals(userId));
}
public boolean isFamilyHead(String familyId, String userId) {

    Family family = familyRepository.findById(familyId)
            .orElseThrow(() -> new RuntimeException("Family not found"));

    return family.getMembers().stream()
            .anyMatch(member ->
                    member.getUserId().equals(userId)
                            && member.getRole() == FamilyRole.HEAD
            );
}
}