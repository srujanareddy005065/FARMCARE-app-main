package com.farmcare.service;

import com.farmcare.dto.PostRequest;
import com.farmcare.dto.ReplyRequest;
import com.farmcare.model.Post;
import com.farmcare.model.Reply;
import com.farmcare.model.User;
import com.farmcare.repository.PostRepository;
import com.farmcare.repository.ReplyRepository;
import com.farmcare.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommunityService {

    private final PostRepository postRepository;
    private final ReplyRepository replyRepository;
    private final UserRepository userRepository;

    private User currentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow();
    }

    public List<Post> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc();
    }

    public Post createPost(PostRequest request) {
        Post post = new Post();
        post.setUser(currentUser());
        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        return postRepository.save(post);
    }

    public Post getPost(Long id) {
        return postRepository.findById(id).orElseThrow();
    }

    public Reply addReply(Long postId, ReplyRequest request) {
        Post post = postRepository.findById(postId).orElseThrow();
        Reply reply = new Reply();
        reply.setPost(post);
        reply.setUser(currentUser());
        reply.setContent(request.getContent());
        return replyRepository.save(reply);
    }
}
