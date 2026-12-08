(function (P) {
  const L = (vi, en) => ({ vi, en });
  P.i18n.add({
    'pc.VET_DRUG': ['Thuốc thú y', 'Veterinary drugs'],
    'pc.VET_BIOLOGICAL': ['Vắc-xin và chế phẩm sinh học', 'Vaccines and biologicals'],
    'pc.COMPOUND_FEED': ['Thức ăn hỗn hợp', 'Compound feed'],
    'pc.PREMIX': ['Premix vitamin, khoáng', 'Vitamin and mineral premix'],
    'pc.FEED_ADDITIVE': ['Phụ gia, thức ăn bổ sung', 'Feed additives and supplements'],
    'pc.AQUA_ENVIRONMENT': ['Xử lý môi trường nuôi thủy sản', 'Aquaculture environment products'],
    'pc.d.VET_DRUG': ['Số đăng ký, hoạt chất, thời gian ngưng thuốc, hồ sơ lô GMP, cảnh giác dược', 'Registration, active ingredients, withdrawal periods, GMP batch records, pharmacovigilance'],
    'pc.d.VET_BIOLOGICAL': ['Như thuốc thú y, thêm chuỗi lạnh và xuất xưởng từng lô', 'As veterinary drugs, plus cold chain and lot release'],
    'pc.d.COMPOUND_FEED': ['Thành phần dinh dưỡng, công thức tối ưu chi phí, hàng xá và bao', 'Nutritional composition, least-cost formulation, bulk and bagged'],
    'pc.d.PREMIX': ['Thành phần dinh dưỡng, tỷ lệ phối trộn, hàm lượng hoạt chất', 'Nutritional composition, inclusion ratios, potency'],
    'pc.d.FEED_ADDITIVE': ['Thành phần, số đăng ký, tỷ lệ phối trộn', 'Composition, registration, inclusion ratios'],
    'pc.d.AQUA_ENVIRONMENT': ['Số đăng ký, thành phần, liều theo thể tích nước hoặc diện tích ao', 'Registration, composition, dosage per water volume or pond area'],
    'sg.LIVESTOCK': ['Gia súc', 'Livestock'],
    'sg.POULTRY': ['Gia cầm', 'Poultry'],
    'sg.AQUACULTURE': ['Thủy sản', 'Aquaculture'],
    'sg.COMPANION': ['Thú cưng', 'Companion animals'],
    'preset.veterinary_medicine': ['Sản xuất thuốc thú y', 'Veterinary medicine manufacturing'],
    'preset.animal_feed': ['Sản xuất thức ăn chăn nuôi', 'Animal feed manufacturing'],
    'preset.aquaculture': ['Vật tư nuôi trồng thủy sản', 'Aquaculture inputs'],
  });

  P.PRODUCT_CLASSES = ['VET_DRUG', 'VET_BIOLOGICAL', 'COMPOUND_FEED', 'PREMIX', 'FEED_ADDITIVE', 'AQUA_ENVIRONMENT'];
  P.SPECIES_GROUPS = ['LIVESTOCK', 'POULTRY', 'AQUACULTURE', 'COMPANION'];
  P.PRESETS = {
    veterinary_medicine: { classes: ['VET_DRUG', 'VET_BIOLOGICAL'], groups: ['LIVESTOCK', 'POULTRY'] },
    animal_feed: { classes: ['COMPOUND_FEED', 'PREMIX', 'FEED_ADDITIVE'], groups: ['LIVESTOCK', 'POULTRY'] },
    aquaculture: { classes: ['COMPOUND_FEED', 'FEED_ADDITIVE', 'AQUA_ENVIRONMENT', 'VET_DRUG'], groups: ['AQUACULTURE'] },
  };
  const S = (code, group, vi, en) => ({ code, group, name: L(vi, en) });
  P.speciesCatalog = [
    S('PIG', 'LIVESTOCK', 'Heo', 'Pig'), S('CATTLE', 'LIVESTOCK', 'Bò', 'Cattle'), S('BUFFALO', 'LIVESTOCK', 'Trâu', 'Buffalo'), S('GOAT', 'LIVESTOCK', 'Dê', 'Goat'),
    S('CHICKEN', 'POULTRY', 'Gà', 'Chicken'), S('DUCK', 'POULTRY', 'Vịt', 'Duck'), S('QUAIL', 'POULTRY', 'Cút', 'Quail'),
    S('WHITELEG_SHRIMP', 'AQUACULTURE', 'Tôm thẻ chân trắng', 'Whiteleg shrimp'), S('TIGER_SHRIMP', 'AQUACULTURE', 'Tôm sú', 'Black tiger shrimp'),
    S('PANGASIUS', 'AQUACULTURE', 'Cá tra', 'Pangasius'), S('TILAPIA', 'AQUACULTURE', 'Cá rô phi', 'Tilapia'),
    S('DOG', 'COMPANION', 'Chó', 'Dog'), S('CAT', 'COMPANION', 'Mèo', 'Cat'),
  ];

  const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  const presetOf = (t) => P.PRESETS[t.industryProfile] || P.PRESETS.veterinary_medicine;
  P.industry = {
    classes: (t) => { t = t || P.tenant(); return t.productClasses || presetOf(t).classes; },
    groups: (t) => { t = t || P.tenant(); return t.speciesGroups || presetOf(t).groups; },
    species: (t) => { t = t || P.tenant(); const groups = P.industry.groups(t); return P.speciesCatalog.concat(t.customSpecies || []).filter((s) => groups.includes(s.group)); },
    allSpecies: (t) => P.speciesCatalog.concat((t || P.tenant()).customSpecies || []),
    speciesText: (codes, t) => {
      const all = P.industry.allSpecies(t);
      return (Array.isArray(codes) ? codes : []).map((c) => { const s = all.find((x) => x.code === c); return s ? P.L(s.name) : c; }).join(', ');
    },
    // the tenant's line of business, named after a preset when the sets match one
    summary: (t) => {
      t = t || P.tenant();
      const classes = P.industry.classes(t), groups = P.industry.groups(t);
      const preset = Object.keys(P.PRESETS).find((k) => same(P.PRESETS[k].classes, classes) && same(P.PRESETS[k].groups, groups))
        || Object.keys(P.PRESETS).find((k) => same(P.PRESETS[k].classes, classes));
      return preset ? P.t('preset.' + preset) : classes.map((c) => P.t('pc.' + c)).join(', ');
    },
    hasClass: (code, t) => P.industry.classes(t).includes(code),
  };
})(window.P);
