// src/feature/admin/screens/AdminClassesScreen.tsx

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Search, Plus, Video as VideoIcon, Filter } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import {
  useGetVideosQuery,
  useCreateVideoMutation,
  useUpdateVideoMutation,
  useDeleteVideoMutation,
} from "../api/adminApi";
import { AdminHeader } from "../components/AdminHeader";
import { VideoCard } from "../components/VideoCard";
import { CreateVideoModal } from "../components/CreateVideoModal";
import { EditVideoModal } from "../components/EditVideoModal";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { TOPICS } from "../../../constants/topics";
import { Video } from "../types/admin.types";
import { AuthErrorFallback } from "../../auth/components/AuthErrorFallback";

export function AdminClassesScreen() {
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();
  const searchParams = useLocalSearchParams();

  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  // If navigated with ?topic=... from Faculty screen
  useEffect(() => {
    if (searchParams.topic) {
      setSelectedTopic(String(searchParams.topic));
    }
  }, [searchParams.topic]);

  const { data, isLoading, isFetching, error, refetch } = useGetVideosQuery(
    selectedTopic !== "all" ? { topic: selectedTopic } : undefined
  );
  const isAuthError = (error as any)?.status === 401 || (error as any)?.status === 403;

  const [createVideo, { isLoading: isCreating }] = useCreateVideoMutation();
  const [updateVideo, { isLoading: isUpdating }] = useUpdateVideoMutation();
  const [deleteVideo] = useDeleteVideoMutation();

  const videos: Video[] = data || [];

  const filteredVideos = videos.filter((v) =>
    `${v.title} ${v.description || ""} ${v.topic}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleCreate = async (videoData: {
    title: string;
    description: string;
    youtubeUrl: string;
    topics: string[];
    isLive: boolean;
  }) => {
    try {
      // Create a video per selected topic (matching web app batch behavior)
      for (const t of videoData.topics) {
        await createVideo({
          title: videoData.title,
          description: videoData.description,
          youtubeUrl: videoData.youtubeUrl,
          topic: t,
          isLive: videoData.isLive,
        }).unwrap();
      }
      showSuccess(`Published ${videoData.topics.length} class session(s)!`);
      setCreateModalVisible(false);
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to publish classes");
    }
  };

  const handleUpdate = async (id: string, updateData: Partial<Video>) => {
    try {
      await updateVideo({ id, data: updateData }).unwrap();
      showSuccess("Class session updated successfully!");
      setEditModalVisible(false);
      setSelectedVideo(null);
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to update video");
    }
  };

  const handleToggleLive = async (video: Video) => {
    const nextStatus = !video.isLive;
    try {
      await updateVideo({ id: video._id, data: { isLive: nextStatus } }).unwrap();
      showSuccess(nextStatus ? "Stream is now marked LIVE!" : "Live status removed");
      refetch();
    } catch (err: any) {
      showError(err?.data?.error || "Failed to update live status");
    }
  };

  const handleDelete = (video: Video) => {
    Alert.alert(
      "Delete Video",
      `Are you sure you want to delete "${video.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteVideo(video._id).unwrap();
              showSuccess("Video deleted successfully");
              refetch();
            } catch (err: any) {
              showError(err?.data?.error || "Failed to delete video");
            }
          },
        },
      ]
    );
  };

  if (isAuthError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
        <AdminHeader title="Classes & Sessions" />
        <AuthErrorFallback
          title="Session Expired"
          message="Your administrative session has expired. Please sign in again to view class sessions."
          onRetry={refetch}
          isRetrying={isFetching}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      {/* Header */}
      <AdminHeader
        title="Classes & Sessions"
        subtitle={`Total: ${videos.length} video lectures`}
        onRefresh={refetch}
        rightAction={
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={() => setCreateModalVisible(true)}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Add Class</Text>
          </TouchableOpacity>
        }
      />

      {/* Topic Filter Chips Scroll */}
      <View style={[styles.topicsBar, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.topicsScroll}
        >
          <TouchableOpacity
            onPress={() => setSelectedTopic("all")}
            style={[
              styles.topicChip,
              {
                backgroundColor: selectedTopic === "all" ? colors.primary : colors.bgTertiary,
                borderColor: selectedTopic === "all" ? colors.primary : colors.borderPrimary,
              },
            ]}
          >
            <Text
              style={[
                styles.topicChipText,
                { color: selectedTopic === "all" ? "#FFFFFF" : colors.textPrimary },
              ]}
            >
              All Topics
            </Text>
          </TouchableOpacity>

          {TOPICS.map((topic) => {
            const isSelected = selectedTopic === topic;
            return (
              <TouchableOpacity
                key={topic}
                onPress={() => setSelectedTopic(topic)}
                style={[
                  styles.topicChip,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.bgTertiary,
                    borderColor: isSelected ? colors.primary : colors.borderPrimary,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.topicChipText,
                    { color: isSelected ? "#FFFFFF" : colors.textPrimary },
                  ]}
                >
                  {topic}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchBox, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <Input
          placeholder="Search sessions by title or description..."
          value={search}
          onChangeText={setSearch}
          containerStyle={{ marginBottom: 0 }}
          leftIcon={<Search size={16} color={colors.textTertiary} />}
        />
      </View>

      {/* Videos List */}
      <FlatList
        data={filteredVideos}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <VideoCard
            video={item}
            onToggleLive={handleToggleLive}
            onEdit={(v) => {
              setSelectedVideo(v);
              setEditModalVisible(true);
            }}
            onDelete={handleDelete}
            toggling={isUpdating}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          isLoading ? (
            <View style={styles.centerContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                Loading video sessions...
              </Text>
            </View>
          ) : (
            <View style={styles.centerContainer}>
              <VideoIcon size={48} color={colors.textTertiary} />
              <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
                No video sessions found
              </Text>
              <Text style={[styles.emptyText, { color: colors.textTertiary }]}>
                {search || selectedTopic !== "all"
                  ? "Try resetting filters or search."
                  : "Click Add Class to upload YouTube lectures."}
              </Text>
              <Button
                title="Add New Class"
                variant="primary"
                onPress={() => setCreateModalVisible(true)}
                style={{ marginTop: 12 }}
              />
            </View>
          )
        }
      />

      {/* Modals */}
      <CreateVideoModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onSubmit={handleCreate}
        loading={isCreating}
      />

      <EditVideoModal
        visible={editModalVisible}
        video={selectedVideo}
        onClose={() => {
          setEditModalVisible(false);
          setSelectedVideo(null);
        }}
        onSubmit={handleUpdate}
        loading={isUpdating}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  addBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  topicsBar: {
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  topicsScroll: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
  },
  topicChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  topicChipText: {
    fontSize: 12,
    fontWeight: "600",
  },
  searchBox: {
    padding: 12,
    borderBottomWidth: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  centerContainer: {
    padding: 40,
    alignItems: "center",
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
  },
  emptyText: {
    fontSize: 13,
    textAlign: "center",
  },
});

export default AdminClassesScreen;

