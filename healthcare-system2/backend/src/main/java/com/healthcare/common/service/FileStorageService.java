package com.healthcare.common.service;

import com.healthcare.common.exception.ApiException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Set;
import java.util.UUID;

@Service
public class FileStorageService {

    private static final Set<String> ALLOWED = Set.of(
            "image/jpeg", "image/png", "image/gif", "image/webp");

    private final Path root;
    private final String urlPrefix;

    public FileStorageService(
            @Value("${app.upload.dir}") String uploadDir,
            @Value("${app.upload.url-prefix}") String urlPrefix) throws IOException {
        this.root = Paths.get(uploadDir).toAbsolutePath().normalize();
        this.urlPrefix = urlPrefix.endsWith("/") ? urlPrefix.substring(0, urlPrefix.length() - 1) : urlPrefix;
        Files.createDirectories(this.root.resolve("doctors"));
    }

    /** 의사 사진을 doctors/ 폴더에 저장하고 접근 URL을 반환합니다. */
    public String storeDoctorPhoto(Long doctorId, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "사진 파일이 없습니다.");
        }
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED.contains(contentType)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "jpg, png, gif, webp 이미지만 업로드할 수 있습니다.");
        }

        String ext = switch (contentType) {
            case "image/png" -> ".png";
            case "image/gif" -> ".gif";
            case "image/webp" -> ".webp";
            default -> ".jpg";
        };
        String filename = "doctor-" + doctorId + "-" + UUID.randomUUID().toString().substring(0, 8) + ext;
        Path target = root.resolve("doctors").resolve(filename);

        try {
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "파일 저장에 실패했습니다.");
        }
        return urlPrefix + "/doctors/" + filename;
    }
}
