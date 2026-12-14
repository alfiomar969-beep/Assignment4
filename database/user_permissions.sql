-- Replace <strong_password> before running this script as a MySQL administrator.
CREATE USER IF NOT EXISTS 'store_manager'@'localhost'
  IDENTIFIED BY '<strong_password>';

GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';

-- Required later: remove UPDATE permission.
REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';

-- Requirement: DELETE only on the Sales table.
-- Grant DELETE on Sales, and not on Suppliers or Products.
GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';

FLUSH PRIVILEGES;
