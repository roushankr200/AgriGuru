import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Heart,
  MessageCircle,
  Share2,
  Plus,
  Users,
  Clock,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface CommunityPost {
  id: string;
  user_id: string;
  author_name: string;
  content: string;
  created_at: string;
  post_type: "text" | "poll";
  poll_options?: string[];
  likes_count: number;
  comments_count: number;
  user_has_liked?: boolean;
}

interface CommunityComment {
    id: string;
    post_id: string;
    user_id: string;
    author_name: string;
    content: string;
    created_at: string;
  }

const Community = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [comments, setComments] = useState<Record<string, CommunityComment[]>>(
    {}
  );
  const [loading, setLoading] = useState(true);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({
    content: "",
    postType: "text" as "text" | "poll",
    pollOptions: ["", ""],
  });
  const [newComment, setNewComment] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<
    Record<string, boolean>
  >({});

  // ------------------ Fetch Posts ------------------
  useEffect(() => {
    fetchPosts();
  }, [user]);

  const fetchPosts = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("community_posts")
      .select(
        `
        id,
        user_id,
        author_name,
        content,
        created_at,
        post_type,
        poll_options,
        community_comments (id),
        community_likes (user_id)
      `
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching posts:", error);
      setLoading(false);
      return;
    }

    const transformed: CommunityPost[] =
      data?.map((post: any) => ({
        id: post.id,
        user_id: post.user_id,
        author_name: post.author_name,
        content: post.content,
        created_at: post.created_at,
        post_type: post.post_type,
        poll_options: post.poll_options,
        likes_count: post.community_likes?.length || 0,
        comments_count: post.community_comments?.length || 0,
        user_has_liked: post.community_likes?.some(
          (like: any) => like.user_id === user?.id
        ),
      })) || [];

    setPosts(transformed);
    setLoading(false);
  };

  // ------------------ Create Post ------------------
  const createPost = async () => {
    if (!user) {
      alert("Please login first to create a post.");
      return;
    }
    if (!newPost.content.trim()) return;

    const { error } = await supabase.from("community_posts").insert([
      {
        user_id: user.id,
        author_name: user.user_metadata?.full_name || user.email,
        content: newPost.content,
        post_type: newPost.postType,
        poll_options:
          newPost.postType === "poll"
            ? newPost.pollOptions.filter((o) => o.trim())
            : null,
      },
    ]);

    if (error) {
      console.error("Error creating post:", error);
      return;
    }

    setNewPost({ content: "", postType: "text", pollOptions: ["", ""] });
    setShowCreatePost(false);
    fetchPosts();
  };

  // ------------------ Like ------------------
  const toggleLike = async (postId: string, currentlyLiked: boolean) => {
    if (!user) {
      alert("Please login to like posts.");
      return;
    }
    if(currentlyLiked){
    await supabase
    .from("community_likes" as any) // 👈 bypass types
    .delete()
    .eq("post_id", postId)
    .eq("user_id", user.id)
    } else {
      await supabase.from("community_likes").insert([
        {
          post_id: postId,
          user_id: user.id,
        },
      ]);
    }

    fetchPosts();
  };

  // ------------------ Comments ------------------
  const addComment = async (postId: string) => {
    if (!user) {
      alert("Please login to comment.");
      return;
    }
    if (!newComment[postId]?.trim()) return;

    const { error } = await supabase.from("community_comments").insert([
      {
        post_id: postId,
        user_id: user.id,
        author_name: user.user_metadata?.full_name || user.email,
        content: newComment[postId],
      },
    ]);

    if (error) {
      console.error("Error adding comment:", error);
      return;
    }

    setNewComment((prev) => ({ ...prev, [postId]: "" }));
    fetchPosts();
    fetchComments(postId);
  };

  const fetchComments = async (postId: string) => {
    const { data, error } = await supabase
      .from("community_comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Error fetching comments:", error);
      return;
    }

    setComments((prev) => ({ ...prev, [postId]: data || [] }));
  };

  const toggleComments = (postId: string) => {
    setExpandedComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));

    if (!expandedComments[postId]) {
      fetchComments(postId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-hero text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Farming Community</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Connect with fellow farmers, share knowledge, ask questions, and
            grow together
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Create Post Button */}
        <Card className="mb-6">
          <CardContent className="p-4">
            {user ? (
              <Dialog open={showCreatePost} onOpenChange={setShowCreatePost}>
                <DialogTrigger asChild>
                  <Button
                    className="w-full justify-start text-left"
                    variant="ghost"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Share your farming knowledge or ask a question...
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Create a New Post</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Tabs
                      value={newPost.postType}
                      onValueChange={(value) =>
                        setNewPost({
                          ...newPost,
                          postType: value as "text" | "poll",
                        })
                      }
                    >
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="text">Text Post</TabsTrigger>
                        <TabsTrigger value="poll">Poll</TabsTrigger>
                      </TabsList>

                      <TabsContent value="text" className="space-y-4">
                        <Textarea
                          placeholder="Share your tip, ask a question, or start a discussion..."
                          value={newPost.content}
                          onChange={(e) =>
                            setNewPost({ ...newPost, content: e.target.value })
                          }
                          className="min-h-[120px]"
                        />
                      </TabsContent>

                      <TabsContent value="poll" className="space-y-4">
                        <Textarea
                          placeholder="Ask your poll question..."
                          value={newPost.content}
                          onChange={(e) =>
                            setNewPost({ ...newPost, content: e.target.value })
                          }
                          className="min-h-[80px]"
                        />
                        <div className="space-y-2">
                          {newPost.pollOptions.map((option, index) => (
                            <Input
                              key={index}
                              placeholder={`Option ${index + 1}`}
                              value={option}
                              onChange={(e) => {
                                const options = [...newPost.pollOptions];
                                options[index] = e.target.value;
                                setNewPost({
                                  ...newPost,
                                  pollOptions: options,
                                });
                              }}
                            />
                          ))}
                          {newPost.pollOptions.length < 4 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setNewPost({
                                  ...newPost,
                                  pollOptions: [...newPost.pollOptions, ""],
                                })
                              }
                            >
                              Add Option
                            </Button>
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="outline"
                        onClick={() => setShowCreatePost(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={createPost}
                        disabled={!newPost.content.trim()}
                      >
                        Share Post
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ) : (
              <Button
                className="w-full justify-start text-left"
                variant="ghost"
                onClick={() => alert("Please login first to create a post.")}
              >
                <Plus className="h-5 w-5 mr-2" />
                Share your farming knowledge or ask a question...
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Posts Feed */}
        {loading ? (
          <p>Loading posts...</p>
        ) : posts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Users className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
              <p className="text-muted-foreground mb-4">
                Be the first to share your farming knowledge with the community!
              </p>
              {user && (
                <Button onClick={() => setShowCreatePost(true)}>
                  Create First Post
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="mb-4">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {post.author_name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{post.author_name}</p>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatDistanceToNow(new Date(post.created_at), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                  {post.post_type === "poll" && (
                    <Badge variant="secondary">Poll</Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pb-4">
                <p className="mb-4">{post.content}</p>

                {/* Action Buttons */}
                <div className="flex items-center space-x-4 text-muted-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      toggleLike(post.id, post.user_has_liked || false)
                    }
                    className={post.user_has_liked ? "text-red-500" : ""}
                  >
                    <Heart
                      className={`h-4 w-4 mr-1 ${
                        post.user_has_liked ? "fill-current" : ""
                      }`}
                    />
                    {post.likes_count}
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleComments(post.id)}
                  >
                    <MessageCircle className="h-4 w-4 mr-1" />
                    {post.comments_count}
                  </Button>

                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>

                {/* Comments Section */}
                {expandedComments[post.id] && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="space-y-3 mb-4">
                      {comments[post.id]?.map((comment) => (
                        <div key={comment.id} className="flex space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-muted">
                              {comment.author_name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="bg-muted rounded-lg p-3">
                              <p className="font-medium text-sm">
                                {comment.author_name}
                              </p>
                              <p className="text-sm">{comment.content}</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {formatDistanceToNow(
                                new Date(comment.created_at),
                                { addSuffix: true }
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {user && (
                      <div className="flex space-x-2">
                        <Input
                          placeholder="Write a comment..."
                          value={newComment[post.id] || ""}
                          onChange={(e) =>
                            setNewComment((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault();
                              addComment(post.id);
                            }
                          }}
                        />
                        <Button
                          size="sm"
                          onClick={() => addComment(post.id)}
                          disabled={!newComment[post.id]?.trim()}
                        >
                          Post
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Community;
