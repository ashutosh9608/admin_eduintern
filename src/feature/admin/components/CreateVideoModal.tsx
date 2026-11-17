// src/feature/admin/components/CreateVideoModal.tsx

import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, Video as VideoIcon, CheckSquare, Square, Radio } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { TOPICS } from "../../../constants/topics";
import { extractYouTubeId } from "./VideoCard";

interface CreateVideoModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    description: string;
    youtubeUrl: string;
    topics: string[];
    isLive: boolean;
  }) => Promise<void>;
  loading?: boolean;
}

export function CreateVideoModal({
  visible,
  onClose,
  onSubmit,
  loading = false,
}: CreateVideoModalProps) {
  const { colors } = useTheme();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [isLive, setIsLive] = useState(false);
  const [urlError, setUrlError] = useState("");

  const toggleTopic = (t: string) => {
    setSelectedTopics((prev) =>
      prev.includes(t) ? prev.filter((item) => item !== t) : [...prev, t]
    );
  };

  const selectAllTopics = () => {
    if (selectedTopics.length === TOPICS.length) {
      setSelectedTopics([]);
    } else {
      setSelectedTopics([...TOPICS]);
    }
  };

  const handleCreate = async () => {
    if (!title.trim() || !youtubeUrl.trim() || selectedTopics.length === 0) {
      return;
    }

    if (!extractYouTubeId(youtubeUrl.trim())) {
      setUrlError("Invalid YouTube URL or ID format.");
      return;
    }
    setUrlError("");

    await onSubmit({
      title: title.trim(),
      description: description.trim(),
      youtubeUrl: youtubeUrl.trim(),
      topics: selectedTopics,
      isLive,
    });

    // Reset
    setTitle("");
    setDescription("");
    setYoutubeUrl("");
    setSelectedTopics([]);
    setIsLive(false);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={[styles.modalBox, { backgroundColor: colors.bgCard }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderPrimary }]}>
            <View style={styles.titleRow}>
              <VideoIcon size={20} color={colors.primary} />
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Add Class / Recorded Session
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Input
              label="Session Title *"
              placeholder="e.g. Introduction to React Architecture"
              value={title}
              onChangeText={setTitle}
            />

            <Input
              label="YouTube Video / Live Stream URL *"
              placeholder="https://www.youtube.com/watch?v=..."
              value={youtubeUrl}
              onChangeText={(t) => {
                setYoutubeUrl(t);
                setUrlError("");
              }}
              error={urlError}
            />

            <Input
              label="Description (optional)"
              placeholder="Summary of topics covered..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
            />

            {/* Live Toggle */}
            <TouchableOpacity
              onPress={() => setIsLive(!isLive)}
              style={styles.checkboxRow}
            >
              <Radio size={18} color={isLive ? colors.danger : colors.textTertiary} />
              <Text style={[styles.checkboxLabel, { color: colors.textPrimary }]}>
                Mark as Active Live Class
              </Text>
            </TouchableOpacity>

            {/* Topics Multi-Select */}
            <View style={styles.topicHeaderRow}>
              <Text style={[styles.topicHeading, { color: colors.textPrimary }]}>
                Select Target Topics ({selectedTopics.length}/{TOPICS.length}) *
              </Text>
              <TouchableOpacity onPress={selectAllTopics}>
                <Text style={[styles.selectAllBtn, { color: colors.primary }]}>
                  {selectedTopics.length === TOPICS.length ? "Deselect All" : "Select All"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.topicsGrid}>
              {TOPICS.map((topic) => {
                const isSelected = selectedTopics.includes(topic);
                return (
                  <TouchableOpacity
                    key={topic}
                    onPress={() => toggleTopic(topic)}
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
                        styles.topicText,
                        { color: isSelected ? "#FFFFFF" : colors.textSecondary },
                      ]}
                    >
                      {topic}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <View style={[styles.modalFooter, { borderTopColor: colors.borderPrimary }]}>
            <Button
              title="Cancel"
              variant="secondary"
              onPress={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            />
            <Button
              title={loading ? "Publishing..." : `Publish (${selectedTopics.length || 0})`}
              variant="primary"
              onPress={handleCreate}
              loading={loading}
              style={{ flex: 1.5 }}
              disabled={selectedTopics.length === 0}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalBox: {
    maxHeight: "85%",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "bold",
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    padding: 16,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
    paddingVertical: 6,
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  topicHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  topicHeading: {
    fontSize: 13,
    fontWeight: "700",
  },
  selectAllBtn: {
    fontSize: 12,
    fontWeight: "700",
  },
  topicsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  topicChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  topicText: {
    fontSize: 12,
    fontWeight: "500",
  },
  modalFooter: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    gap: 12,
  },
});

export default CreateVideoModal;

