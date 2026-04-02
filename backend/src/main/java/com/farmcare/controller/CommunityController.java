package com.farmcare.controller;

import com.farmcare.dto.PostRequest;
import com.farmcare.dto.ReplyRequest;
import com.farmcare.model.Post;
import com.farmcare.model.Reply;
import com.farmcare.service.CommunityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/community")
@RequiredArgsConstructor
public class CommunityController {

    private final CommunityService communityService;

    @GetMapping("/posts")
    public ResponseEntity<List<Post>> getAllPosts() {
        return ResponseEntity.ok(communityService.getAllPosts());
    }

    @PostMapping("/posts")
    public ResponseEntity<Post> createPost(@RequestBody PostRequest request) {
        return ResponseEntity.ok(communityService.createPost(request));
    }

    @GetMapping("/posts/{id}")
    public ResponseEntity<Post> getPost(@PathVariable Long id) {
        return ResponseEntity.ok(communityService.getPost(id));
    }

    @PostMapping("/posts/{id}/replies")
    public ResponseEntity<Reply> addReply(@PathVariable Long id, @RequestBody ReplyRequest request) {
        return ResponseEntity.ok(communityService.addReply(id, request));
    }
}
