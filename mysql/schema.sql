DROP TABLE IF EXISTS Reviews;
DROP TABLE IF EXISTS Reviews_Requests;
DROP TABLE IF EXISTS Post_Categories;
DROP TABLE IF EXISTS Professional_Profiles_Categories;
DROP TABLE IF EXISTS Likes_Post;
DROP TABLE IF EXISTS Comments_Post;
DROP TABLE IF EXISTS Posts;
DROP TABLE IF EXISTS Favorite_Profiles;
DROP TABLE IF EXISTS Professional_Profiles;
DROP TABLE IF EXISTS Categories;
DROP TABLE IF EXISTS Sessions;
DROP TABLE IF EXISTS Users;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Users`
--

CREATE TABLE `Users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avatar` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `validated` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Categories`
--
CREATE TABLE `Categories` (
  `id` int NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `frequency` int DEFAULT '0',
  `logo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Comments_Post`
--

CREATE TABLE `Comments_Post` (
  `id` bigint UNSIGNED NOT NULL,
  `post_id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('Pendente','Aceito','Denunciado') COLLATE utf8mb4_unicode_ci DEFAULT 'Pendente',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Favorite_Profiles`
--

CREATE TABLE `Favorite_Profiles` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `professional_profile_id` bigint UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Likes_Post`
--

CREATE TABLE `Likes_Post` (
  `id` bigint UNSIGNED NOT NULL,
  `post_id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `feedback` enum('like','dislike') COLLATE utf8mb4_unicode_ci DEFAULT 'like',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Posts`
--

CREATE TABLE `Posts` (
  `id` bigint UNSIGNED NOT NULL,
  `professional_profile_id` bigint UNSIGNED NOT NULL,
  `title` varchar(250) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `price_min` decimal(10,2) DEFAULT NULL,
  `price_max` decimal(10,2) DEFAULT NULL,
  `like_count` int DEFAULT '0',
  `dislike_count` int DEFAULT '0',
  `comment_count` int DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `images` json DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Post_Categories`
--

CREATE TABLE `Post_Categories` (
  `id` bigint UNSIGNED NOT NULL,
  `post_id` bigint UNSIGNED NOT NULL,
  `category_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


--
-- Estrutura para tabela `Professional_Profiles_Categories`
--
CREATE TABLE `Professional_Profiles_Categories` (
  `id` bigint UNSIGNED NOT NULL,
  `professional_profile_id` bigint UNSIGNED NOT NULL,
  `category_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Professional_Profiles`
--

CREATE TABLE `Professional_Profiles` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `logos` JSON DEFAULT NULL,
  `banners` JSON DEFAULT NULL,
  `name` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bio` text COLLATE utf8mb4_unicode_ci,
  `rating_avg` decimal(3,2) DEFAULT '0.00',
  `rating_count` int DEFAULT '0',
  `location` point NOT NULL,
  `state` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `whatsapp` varchar(40) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `contacts` json DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Reviews`
--

CREATE TABLE `Reviews` (
  `id` bigint UNSIGNED NOT NULL,
  `reviews_request_id` bigint UNSIGNED NOT NULL,
  `professional_profile_id` bigint UNSIGNED NOT NULL,
  `reviewer_user_id` bigint UNSIGNED DEFAULT NULL,
  `rating` tinyint NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Reviews_Requests`
--

CREATE TABLE `Reviews_Requests` (
  `id` bigint UNSIGNED NOT NULL,
  `professional_profile_id` bigint UNSIGNED NOT NULL,
  `reviewer_user_id` bigint UNSIGNED DEFAULT NULL,
  `token` char(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `issued_to_whatsapp` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `Sessions`
--

CREATE TABLE `Sessions` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `validity` datetime DEFAULT NULL,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `Categories`
--
ALTER TABLE `Categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Índices de tabela `Comments_Post`
--
ALTER TABLE `Comments_Post`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_comments_post` (`post_id`),
  ADD KEY `idx_comments_user` (`user_id`);

--
-- Índices de tabela `Favorite_Profiles`
--
ALTER TABLE `Favorite_Profiles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`,`professional_profile_id`),
  ADD KEY `idx_favprof_prof` (`professional_profile_id`);

--
-- Índices de tabela `Likes_Post`
--
ALTER TABLE `Likes_Post`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `post_id` (`post_id`,`user_id`),
  ADD KEY `idx_likes_user` (`user_id`);

--
-- Índices de tabela `Posts`
--
ALTER TABLE `Posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_posts_active` (`is_active`),
  ADD KEY `idx_posts_prof` (`professional_profile_id`),
  ADD KEY `idx_posts_created_at` (`created_at`),
  ADD KEY `idx_posts_price_min` (`price_min`);
ALTER TABLE `Posts` ADD FULLTEXT KEY `ft_posts_title_desc` (`title`,`description`);

--
-- Índices de tabela `Post_Categories`
--
ALTER TABLE `Post_Categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `post_id` (`post_id`,`category_id`),
  ADD KEY `idx_pc_category` (`category_id`);

--
-- Índices de tabela `Professional_Profiles_Categories`
--
ALTER TABLE `Professional_Profiles_Categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `professional_profile_id` (`professional_profile_id`,`category_id`),
  ADD KEY `idx_pc_category` (`category_id`);

--
-- Índices de tabela `Professional_Profiles`
--
ALTER TABLE `Professional_Profiles`
  ADD PRIMARY KEY (`id`),
  ADD SPATIAL KEY `location` (`location`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `idx_prof_city` (`city`),
  ADD KEY `idx_prof_state` (`state`),
  ADD KEY `idx_prof_whatsapp` (`whatsapp`),
  ADD KEY `idx_prof_city_state` (`state`,`city`);

--
-- Índices de tabela `Reviews`
--
ALTER TABLE `Reviews`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `reviews_request_id` (`reviews_request_id`),
  ADD KEY `reviewer_user_id` (`reviewer_user_id`),
  ADD KEY `idx_reviews_prof` (`professional_profile_id`);

--
-- Índices de tabela `Reviews_Requests`
--
ALTER TABLE `Reviews_Requests`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `token` (`token`),
  ADD KEY `idx_reviewsreq_prof` (`professional_profile_id`),
  ADD KEY `idx_reviewsreq_reviewer` (`reviewer_user_id`);

--
-- Índices de tabela `Sessions`
--
ALTER TABLE `Sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Índices de tabela `Users`
--
ALTER TABLE `Users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_users_email` (`email`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `Categories`
--
ALTER TABLE `Categories`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Comments_Post`
--
ALTER TABLE `Comments_Post`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Favorite_Profiles`
--
ALTER TABLE `Favorite_Profiles`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Likes_Post`
--
ALTER TABLE `Likes_Post`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Posts`
--
ALTER TABLE `Posts`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Post_Categories`
--
ALTER TABLE `Post_Categories`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Professional_Profiles`
--
ALTER TABLE `Professional_Profiles`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Reviews`
--
ALTER TABLE `Reviews`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Reviews_Requests`
--
ALTER TABLE `Reviews_Requests`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Sessions`
--
ALTER TABLE `Sessions`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `Users`
--
ALTER TABLE `Users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- Restrições para tabelas despejadas
--

--
-- Restrições para tabelas `Comments_Post`
--
ALTER TABLE `Comments_Post`
  ADD CONSTRAINT `Comments_Post_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Comments_Post_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE;

--
-- Restrições para tabelas `Favorite_Profiles`
--
ALTER TABLE `Favorite_Profiles`
  ADD CONSTRAINT `Favorite_Profiles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Favorite_Profiles_ibfk_2` FOREIGN KEY (`professional_profile_id`) REFERENCES `Professional_Profiles` (`id`) ON DELETE CASCADE;

--
-- Restrições para tabelas `Likes_Post`
--
ALTER TABLE `Likes_Post`
  ADD CONSTRAINT `Likes_Post_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Likes_Post_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE;

--
-- Restrições para tabelas `Posts`
--
ALTER TABLE `Posts`
  ADD CONSTRAINT `Posts_ibfk_1` FOREIGN KEY (`professional_profile_id`) REFERENCES `Professional_Profiles` (`id`) ON DELETE CASCADE;

--
-- Restrições para tabelas `Post_Categories`
--
ALTER TABLE `Post_Categories`
  ADD CONSTRAINT `Post_Categories_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `Posts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Post_Categories_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `Categories` (`id`) ON DELETE CASCADE;

--
-- Restrições para tabelas `Professional_Profiles`
--
ALTER TABLE `Professional_Profiles`
  ADD CONSTRAINT `Professional_Profiles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE;

--
-- Restrições para tabelas `Reviews`
--
ALTER TABLE `Reviews`
  ADD CONSTRAINT `Reviews_ibfk_1` FOREIGN KEY (`reviews_request_id`) REFERENCES `Reviews_Requests` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Reviews_ibfk_2` FOREIGN KEY (`professional_profile_id`) REFERENCES `Professional_Profiles` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Reviews_ibfk_3` FOREIGN KEY (`reviewer_user_id`) REFERENCES `Users` (`id`) ON DELETE SET NULL;

--
-- Restrições para tabelas `Reviews_Requests`
--
ALTER TABLE `Reviews_Requests`
  ADD CONSTRAINT `Reviews_Requests_ibfk_1` FOREIGN KEY (`professional_profile_id`) REFERENCES `Professional_Profiles` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `Reviews_Requests_ibfk_2` FOREIGN KEY (`reviewer_user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE;

--
-- Restrições para tabelas `Sessions`
--
ALTER TABLE `Sessions`
  ADD CONSTRAINT `Sessions_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;