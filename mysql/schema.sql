-- ---------- users
DROP TABLE IF EXISTS Users;
DROP TABLE IF EXISTS Sessions;
DROP TABLE IF EXISTS Professional_Profiles;
DROP TABLE IF EXISTS Categories;
DROP TABLE IF EXISTS Posts;
DROP TABLE IF EXISTS Post_Categories;
DROP TABLE IF EXISTS Likes_Post;
DROP TABLE IF EXISTS Comments_Post;
DROP TABLE IF EXISTS Reviews_Requests;
DROP TABLE IF EXISTS Reviews;

CREATE TABLE Users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150),
  email VARCHAR(150) UNIQUE NULL,
  password_hash VARCHAR(255) NULL,
  avatar VARCHAR(500) NULL,
  whatsapp VARCHAR(40) NULL,
  more_contacts JSON NULL,       -- ex: [{"type":"phone","value":"+5511999..."}, ...] (opcional)
  validated BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  INDEX idx_users_whatsapp (whatsapp),
  INDEX idx_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Sessions` (
	id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
	user_id BIGINT UNSIGNED NOT NULL,
	`token` varchar(255) DEFAULT NULL,
	validity datetime DEFAULT NULL,
	createdAt timestamp DEFAULT CURRENT_TIMESTAMP,
	updatedAt timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	FOREIGN KEY (user_id) REFERENCES Usuarios(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- professional_profiles
CREATE TABLE Professional_Profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,  
  bio TEXT NULL,
  rating_avg DECIMAL(3,2) DEFAULT 0.00,
  rating_count INT DEFAULT 0,
  city VARCHAR(100) NULL,
  state VARCHAR(100) NULL,
  location POINT NULL,
  SPATIAL INDEX (location),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_prof_city (city),
  INDEX idx_prof_state (state)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- categories
CREATE TABLE Categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  frequency INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- posts (anúncios)
CREATE TABLE Posts (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  professional_profile_id BIGINT UNSIGNED NOT NULL, -- refere-se ao profile
  title VARCHAR(250) NOT NULL,
  description TEXT NULL,
  price_min DECIMAL(10,2) NULL,
  price_max DECIMAL(10,2) NULL,
  like_count INT DEFAULT 0,
  dislike_count INT DEFAULT 0,
  comment_count INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  images JSON NULL,            -- ex: ["s3://...","s3://..."]
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  FOREIGN KEY (professional_profile_id) REFERENCES professional_profiles(id) ON DELETE CASCADE,
  FULLTEXT KEY ft_posts_title_desc (title, description),
  INDEX idx_posts_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- post_categories (N:N)
CREATE TABLE Post_Categories (
  post_id BIGINT UNSIGNED NOT NULL,
  category_id INT NOT NULL,
  PRIMARY KEY (post_id, category_id),
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  INDEX idx_pc_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- likes_post
-- permite um registro por (post, user). status pode ser usado para workflow.
CREATE TABLE Likes_Post (
	post_id BIGINT UNSIGNED NOT NULL,
	user_id BIGINT UNSIGNED NOT NULL,
	feedback ENUM('like','dislike') DEFAULT 'like',
	comment TEXT NULL,
	`status` ENUM('Pendente','Aceito','Denunciado') DEFAULT 'Pendente',
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY (post_id, user_id),
	FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
	FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
	INDEX idx_likes_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- comments_post
-- permite vários comentários do mesmo usuário em posts; se quiser limitar 1 comentário por user/post
-- use UNIQUE KEY (post_id, user_id) em vez do id autoincrement.
CREATE TABLE Comments_Post (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  post_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_comments_post (post_id),
  INDEX idx_comments_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- reviews_requests (tokens para avaliação)
CREATE TABLE Reviews_Requests (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  professional_profile_id BIGINT UNSIGNED NOT NULL, -- o profile que requisitou
  reviewer_user_id BIGINT UNSIGNED NOT NULL,        -- quem receberá o link
  token CHAR(64) NOT NULL UNIQUE,                   -- gerar de forma segura com uma lógica de ser apenas um por semana para o mesmo avaliador
  issued_to_whatsapp VARCHAR(50) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (professional_profile_id) REFERENCES professional_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewer_user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_reviewsreq_prof (professional_profile_id),
  INDEX idx_reviewsreq_reviewer (reviewer_user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------- reviews
-- cada review vincula a uma reviews_requests usada (single-use)
CREATE TABLE Reviews (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reviews_request_id BIGINT UNSIGNED NOT NULL UNIQUE,
  professional_profile_id BIGINT UNSIGNED NOT NULL,
  reviewer_user_id BIGINT UNSIGNED NULL,
  rating TINYINT NOT NULL CHECK (rating BETWEEN 0 AND 5),
  comment TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (reviews_request_id) REFERENCES reviews_requests(id) ON DELETE CASCADE,
  FOREIGN KEY (professional_profile_id) REFERENCES professional_profiles(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewer_user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_reviews_prof (professional_profile_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
