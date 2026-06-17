 
CREATE DATABASE DessertHub;
GO

USE DessertHub;
GO

 
CREATE TABLE Users (
    UserID INT IDENTITY(1,1) PRIMARY KEY,
    Username NVARCHAR(100) NOT NULL,
    Email NVARCHAR(150) NOT NULL,
    Password NVARCHAR(255) NOT NULL,
    Phone NVARCHAR(20) NOT NULL
);

 
CREATE TABLE Categories (
    CategoryID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL
);

 
CREATE TABLE Products (
    ProductID INT IDENTITY(1,1) PRIMARY KEY,
    CategoryID INT NOT NULL,
    Name NVARCHAR(100) NOT NULL,
    ImageURL NVARCHAR(255),

    FOREIGN KEY (CategoryID) REFERENCES Categories(CategoryID)
);

 
CREATE TABLE Sizes (
    SizeID INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(50) NOT NULL
);

 
CREATE TABLE ProductPrices (
    ProductID INT NOT NULL,
    SizeID INT NOT NULL,
    Price DECIMAL(10,2) NOT NULL,

    PRIMARY KEY (ProductID, SizeID),

    FOREIGN KEY (ProductID) REFERENCES Products(ProductID),
    FOREIGN KEY (SizeID) REFERENCES Sizes(SizeID)
);

 
CREATE TABLE Orders (
    OrderID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    OrderDate DATETIME DEFAULT GETDATE(),

    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);

 
CREATE TABLE OrderItems (
    OrderItemID INT IDENTITY(1,1) PRIMARY KEY,
    OrderID INT NOT NULL,
    ProductID INT NOT NULL,
    SizeID INT NOT NULL,
    Quantity INT NOT NULL,

    FOREIGN KEY (OrderID) REFERENCES Orders(OrderID),
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID),
    FOREIGN KEY (SizeID) REFERENCES Sizes(SizeID)
);

 
CREATE TABLE Cart (
    CartID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    ProductID INT NOT NULL,
    SizeID INT NOT NULL,
    Quantity INT NOT NULL,

    FOREIGN KEY (UserID) REFERENCES Users(UserID),
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID),
    FOREIGN KEY (SizeID) REFERENCES Sizes(SizeID)
);


 
INSERT INTO Categories (Name)
VALUES 
('Cakes'),
('Cookies'),
('Macarons'),
('Cupcakes'),
('Pies');


INSERT INTO Sizes (Name)
VALUES 
('Piece'),
('Full');
 

INSERT INTO Products (CategoryID, Name)
VALUES
(1, 'Chocolate Cake'),
(1, 'Cheesecake'),
(1, 'Strawberry Cake'),
(1, 'Cream Cake'),
(1, 'Heart Cake'),
(1, 'Birthday Cake'),

(2, 'Chips Cookies'),
(2, 'Heart Cookies'),
(2, 'Jam Cookies'),
(2, 'Pumpkin Cookies'),
(2, 'Peanut Butter'),
(2, 'Red Velvet'),

(3, 'Heart Macarons'),
(3, 'Pumpkin Macarons'),
(3, 'Lavander Macarons'),
(3, 'Salted Caramel'),
(3, 'Dark Chocolate Macarons'),
(3, 'Coffee Macarons'),

(4, 'Chocolate Cupcakes'),
(4, 'Blueberry Cupcakes'),
(4, 'Red Velvet Cupcakes'),
(4, 'Pumpkin Cupcakes'),
(4, 'Heart Cupcakes'),
(4, 'Birthday Cupcakes'),

(5, 'Apple Pie'),
(5, 'Pumpkin Pie'),
(5, 'Pecan Pie'),
(5, 'Mixed Berry Pie');


INSERT INTO ProductPrices (ProductID, SizeID, Price)
VALUES
-- Cakes
(1, 1, 45),  -- Chocolate Cake Piece
(1, 2, 250),   -- Chocolate Cake Full

(2, 1, 50), --Cheesecake Piece
(2, 2, 280), --Cheesecake Full

(3, 1, 40), --Strawberry Cake Piece
(3, 2, 220), --Strawberry Cake Full

(4, 1, 45), --Cream Cake Piece
(4, 2, 260), --Cream Cake Full

(5, 1, 45), --Heart Cake Piece
(5, 2, 240), --Heart Cake Full

(6, 1 , 50), --Birthday Cake Piece
(6, 2, 270), --Birthday Cake Full

-- Cookies 
(7, 1, 30), --Chips Cookies
(8, 1, 30), --Heart Cookies
(9, 1, 35), --Jam Cookies
(10, 1, 40), --Pumpkin Cookies
(11, 1, 35), --peanut butter
(12, 1, 40), --red velvet

-- Macarons
(13, 1, 25), --heart
(14, 1, 35), --pumpkin
(15, 1, 40), --lavander
(16, 1, 30),  --caramel
(17, 1, 25), --dark choco
(18, 1, 35),  --coffee

-- Cupcakes
(19, 1, 45),--chocolate
(20, 1, 40), --blueberry
(21, 1,35), --red vel
(22, 1, 50), --pumpkin
(23, 1, 45), --heart
(24, 1, 55), --bd

 

-- Pies 
(25, 1, 30),  -- apple
(25, 2, 120),

(26, 1, 25), --pumpkin
(26, 2, 110),

(27, 1, 35), --pecam
(27, 2, 150),

(28, 1, 35), --mixed berry
(28, 2, 140);