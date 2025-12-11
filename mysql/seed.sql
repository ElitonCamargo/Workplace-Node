DELETE FROM `Users`;
DELETE FROM `Categories`;

INSERT INTO `Users` (`id`, `name`, `email`, `password`) VALUES
(1, 'Admin User', 'admin@gmail.com', 'admin123'),
(2, 'Regular User', 'regular@gmail.com', 'regular123');

INSERT INTO `Categories` (`id`, `name`, `frequency`, `logo`) VALUES
(1, 'Work', 5, 'work_logo.png'),
(2, 'Personal', 3, 'personal_logo.png'),
(3, 'Fitness', 4, 'fitness_logo.png');