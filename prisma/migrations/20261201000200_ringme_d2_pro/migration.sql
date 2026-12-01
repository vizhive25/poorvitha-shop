-- Follow-up for the Bold D2 Pro: it had already been priced in the admin, so the earlier migration (which only touched rows still on "price on request") skipped it.
-- Specs from the Ringme smartphone catalogue; MRP 13,499 from the owner's list (4GB/64GB). The selling price is left as set in the admin.

UPDATE `Product` SET
  `highlights` = '["6.56 inch display with a secondary dual display","RAM / ROM: 4GB / 64GB","Camera: 5MP front / 13MP rear","Battery: 4500 mAh","Jio support","Colours: Sky Blue, Navy Blue, White","Box contents: Ringme smartphone, Type-C charging cable, free premium back cover, free screen guard, free SIM eject pin","Warranty: 3 months All India service centre warranty"]',
  `description` = 'Ringme Bold D2 Pro smartphone with a 6.56-inch display plus a secondary dual display, 4GB RAM and 64GB storage, 5MP front and 13MP rear cameras and a 4500 mAh battery. Available in Sky Blue, Navy Blue and White.'
WHERE `slug` = 'ringme-bold-d2-pro';

UPDATE `Product` SET `mrp` = 13499 WHERE `slug` = 'ringme-bold-d2-pro' AND `priceOnRequest` = 0 AND `mrp` = `price` AND `price` < 13499;
