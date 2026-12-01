-- The single "Mobile Phones" category is split into "Smartphones" and "Feature Phones".
-- Every phone first becomes a smartphone; the feature (keypad) phones are then moved. The old address /category/mobile-phones redirects to Smartphones.

UPDATE `Product` SET `category` = 'smartphones' WHERE `category` = 'mobile-phones';

UPDATE `Product` SET `category` = 'feature-phones' WHERE `slug` IN (
  'ringme-the-royal-v2', 'ringme-legend', 'ringme-bold-z', 'ringme-bold-x',
  'ringme-supreme-4g', 'ringme-r2173', 'ringme-r1708', 'ringme-r312',
  'ringme-r310', 'ringme-jumbo-2-4-lcd-feature-phone', 'ringme-316c-feature-phone-with-crystal-keypad', 'ringme-310c-feature-phone-with-crystal-keypad',
  'ringme-312c-crystal-keypad', 'snexian-rock-r6', 'snexian-rock-x', 'snexian-rock-4g-3-0',
  'snexian-bold-777c', 'snexian-bravo-4g', 'snexian-bold-40k', 'snexian-guru-gt-4g',
  'snexian-guru-4g', 'snexian-rock-z', 'itel-care', 'itel-ace-4-shine',
  'itel-muzik', 'itel-tough', 'itel-ace-3-heera', 'itel-aqua',
  'itel-it2165c', 'itel-ace-2-heera', 'itel-king-signal', 'itel-flip-one',
  'itel-super-guru-4g', 'itel-super-guru-max', 'itel-it5262', 'itel-it5330',
  'itel-it2181', 'itel-it9120', 'itel-power-450', 'itel-circle-1',
  'itel-it5608-neo', 'itel-it5027', 'itel-it2175p', 'itel-2165s-keypad',
  'ringme-mini-25c', 'ringme-mini-26c', 'ringme-mini-27c', 'ringme-micro-2',
  'ringme-micro-3', 'ringme-micro-4', 'ringme-micro-5', 'ringme-r115c',
  'ringme-r117c', 'ringme-bold-70c'
);
