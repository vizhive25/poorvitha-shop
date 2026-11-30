-- Feature-phone prices from the itel FP PRICE LIST (Nov 2026, South): MRP from the list, selling price = dealer price + Rs 350.
-- The dealer price itself is not stored anywhere. Each row only changes while the price is still the value seen when this was prepared,
-- so prices edited by hand in the admin since then are never overwritten. The selling price never exceeds the MRP.

UPDATE `Product` SET `price` = 1737, `mrp` = 1999 WHERE `slug` = 'itel-tough' AND `priceOnRequest` = 0 AND `price` = 1499; -- Tough (it4520)
UPDATE `Product` SET `price` = 2797, `mrp` = 3999 WHERE `slug` = 'itel-super-guru-max' AND `priceOnRequest` = 0 AND `price` = 2409; -- Super Guru 4G Max (it9310)
UPDATE `Product` SET `price` = 2644, `mrp` = 3299 WHERE `slug` = 'itel-it9120' AND `priceOnRequest` = 0 AND `price` = 2189; -- it9120 4G
UPDATE `Product` SET `price` = 1675, `mrp` = 1699 WHERE `slug` = 'itel-care' AND `priceOnRequest` = 0 AND `price` = 1499; -- CARE (it2800)
UPDATE `Product` SET `price` = 1209, `mrp` = 1299 WHERE `slug` = 'itel-ace-3-heera' AND `priceOnRequest` = 0 AND `price` = 949; -- ACE 3 Heera (ACE 3 SS)
UPDATE `Product` SET `price` = 1159, `mrp` = 1299 WHERE `slug` = 'itel-ace-2-heera' AND `priceOnRequest` = 0 AND `price` = 1109; -- ACE 2 Heera
UPDATE `Product` SET `price` = 1289, `mrp` = 1399 WHERE `slug` = 'itel-ace-4-shine' AND `priceOnRequest` = 0 AND `price` = 1059; -- ACE 4 SHINE
UPDATE `Product` SET `price` = 1349, `mrp` = 1499 WHERE `slug` = 'itel-it2165c' AND `priceOnRequest` = 0 AND `price` = 1219; -- it2165C
UPDATE `Product` SET `price` = 1419, `mrp` = 1599 WHERE `slug` = 'itel-it2181' AND `priceOnRequest` = 0 AND `price` = 1299; -- it2181 (it2181A)
UPDATE `Product` SET `price` = 1601, `mrp` = 1899 WHERE `slug` = 'itel-it5608-neo' AND `priceOnRequest` = 0 AND `price` = 1479; -- it5608 Neo
UPDATE `Product` SET `price` = 1529, `mrp` = 1849 WHERE `slug` = 'itel-it5027' AND `priceOnRequest` = 0 AND `price` = 1439; -- it5027 SLIM
UPDATE `Product` SET `price` = 1779, `mrp` = 2199 WHERE `slug` = 'itel-it5262' AND `priceOnRequest` = 0 AND `price` = 1669; -- it5262
UPDATE `Product` SET `price` = 1839, `mrp` = 2399 WHERE `slug` = 'itel-muzik' AND `priceOnRequest` = 0 AND `price` = 1659; -- MUZIK 450L (it5095L)
UPDATE `Product` SET `price` = 1899, `mrp` = 2399 WHERE `slug` = 'itel-it5330' AND `priceOnRequest` = 0 AND `price` = 1799; -- it5330 (it5361)
