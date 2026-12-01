-- itel Power 80 (8GB/128GB) is shown on the shop as "Price on request" (Enquire on WhatsApp) until its India price, MRP and stock are set in the admin.
-- Only switches it on if it is still the untouched draft (hidden, price 0).
UPDATE `Product` SET `active` = 1, `updatedAt` = CURRENT_TIMESTAMP(3) WHERE `slug` = 'itel-power-80-8-128' AND `active` = 0 AND `price` = 0;
