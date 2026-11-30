-- MRP values taken from the "SG PRICE LIST NOV 2026" (MRP column only; dealer prices are not used or stored).
-- Only products that are priced and still have MRP = price are updated, and only when the MRP is above the selling price,
-- so MRPs or prices edited by hand in the admin are never overwritten.

UPDATE `Product` SET `mrp` = 10999 WHERE `slug` = 'itel-blink-pro'                  AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 10999; -- Blink Pro (ISW-I3)
UPDATE `Product` SET `mrp` = 19999 WHERE `slug` = 'itel-zeno-ai-weaver'             AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 19999; -- Zeno AI Weaver (Z1 Note)
UPDATE `Product` SET `mrp` = 3499  WHERE `slug` = 'itel-rhythm-echo'                AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 3499;  -- Rhythm Echo (IEW-61)
UPDATE `Product` SET `mrp` = 1499  WHERE `slug` = 'itel-roar35-ultra'               AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 1499;  -- Roar 35 Ultra (IEB 35 Ultra)
UPDATE `Product` SET `mrp` = 1999  WHERE `slug` = 'itel-neck-earphone-ieb-65'       AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 1999;  -- Roar 65 (IEB 65)
UPDATE `Product` SET `mrp` = 5999  WHERE `slug` = 'itel-infrared-cooktop-2200w'     AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 5999;  -- 2200W Infrared Cooktop (INDU-002IN)
UPDATE `Product` SET `mrp` = 3999  WHERE `slug` = 'itel-induction-stove-1400w'      AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 3999;  -- 1400W Induction Stove (INDU-001IN)
UPDATE `Product` SET `mrp` = 1999  WHERE `slug` = 'itel-powerbank-t157'             AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 1999;  -- Star 120F (T157)
UPDATE `Product` SET `mrp` = 799   WHERE `slug` = 'itel-car-charger-icc-ca451'      AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 799;   -- ICC-CA451
UPDATE `Product` SET `mrp` = 499   WHERE `slug` = 'itel-65w-type-c-cable'           AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 499;   -- ICD-CC302 (65W cable)
UPDATE `Product` SET `mrp` = 599   WHERE `slug` = 'itel-100w-type-c-cable'          AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 599;   -- ICD-CC501 (100W cable)
UPDATE `Product` SET `mrp` = 2499  WHERE `slug` = 'itel-solar-light-4-panel'        AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 2499;  -- ISL-001 / ISL-002 (same MRP)
UPDATE `Product` SET `mrp` = 2499  WHERE `slug` = 'itel-solar-light-single-panel'   AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 2499;  -- ISL-001 / ISL-002 (same MRP)
