-- Smartphone selling prices from the itel SP PRICE LIST (Nov 2026, South): the list's MOP is the selling price.
-- Variants were matched on RAM + storage: City 300 = 4+64, A100 Pro = 3+64, A100C = 2+64 (6 GB shown = 2 GB + 4 GB virtual).
-- The list has no MRP column, so the MRP is only raised when it would otherwise be below the new price (no discount is invented).
-- Each row only changes while the price is still the value seen when this was prepared, so hand edits in the admin are kept.

UPDATE `Product` SET `price` = 14599, `mrp` = GREATEST(`mrp`, 14599) WHERE `slug` = 'itel-city-300' AND `priceOnRequest` = 0 AND `price` = 14999; -- City 300 5G, 4+64 (C672N)
UPDATE `Product` SET `price` = 9999,  `mrp` = GREATEST(`mrp`, 9999)  WHERE `slug` = 'itel-a100-pro' AND `priceOnRequest` = 0 AND `price` = 9199;  -- A100 Pro, 3+64 (A6611L)
UPDATE `Product` SET `price` = 8999,  `mrp` = GREATEST(`mrp`, 8999)  WHERE `slug` = 'itel-a100-c'   AND `priceOnRequest` = 0 AND `price` = 8499;  -- A100C, 2+64 (A6611L)
