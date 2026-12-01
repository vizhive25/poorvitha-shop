-- MRP from the owner's Ringme list (1 Dec 2026). Only variants that match the product page exactly (RAM + storage) are applied:
--   S230 Pro 6/64 -> 13,999      S26 Ultra 4/64 (6.79") -> 12,499
-- Rows only change while MRP still equals the price (nothing set by hand is overwritten), and the MRP is above the price.

UPDATE `Product` SET `mrp` = 13999 WHERE `slug` = 'ringme-bold-s230-pro' AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 13999; -- Bold S230 Pro, 6GB/64GB
UPDATE `Product` SET `mrp` = 12499 WHERE `slug` = 'ringme-17-pro'        AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 12499; -- Bold S26 Ultra, 4GB/64GB (slug is historic)
