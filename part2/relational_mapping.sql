-- ERD mapping: User OWNS Product (one-to-many)
-- One user owns zero or many products; every product belongs to exactly one user.

CREATE TABLE Users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  userName VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  role VARCHAR(50) NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- A separate table is required because phone is multivalued.
CREATE TABLE UserPhone (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  phone VARCHAR(30) NOT NULL,
  CONSTRAINT fk_userphone_user FOREIGN KEY (userId)
    REFERENCES Users(id)
    ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE Product (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  stock INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  isDeleted BOOLEAN NOT NULL DEFAULT FALSE,
  ownerId INT NOT NULL,
  CONSTRAINT fk_product_user FOREIGN KEY (ownerId)
    REFERENCES Users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

-- Mapping explanation:
-- Users.id and Product.id are primary keys.
-- ownerId is the foreign key that implements User OWNS Product.
-- UserPhone separates the multivalued phone attribute; (userId, phone)
-- may also be made unique to prevent duplicate phone numbers.
