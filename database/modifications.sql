USE retail_store;

-- Run each statement only after confirming it matches the current database state.
ALTER TABLE Products ADD COLUMN Category VARCHAR(255) NULL;
-- ALTER TABLE Products DROP COLUMN Category;

ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15);

ALTER TABLE Products MODIFY ProductName VARCHAR(255) NOT NULL;
