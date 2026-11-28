import type { TemplateId } from './templatesData';

// 1. FitZone Strength Club (4 distinct gym photos)
import tplGymFloorImg from '../assets/images/tpl_gym_floor_1795619396283.jpg';
import tplGymTurfImg from '../assets/images/tpl_gym_turf_1795620022332.jpg';
import tplGymMorningImg from '../assets/images/tpl_gym_morning_1795620023481.jpg';
import tplGymShakebarImg from '../assets/images/tpl_gym_shakebar_1795620022740.jpg';

// 2. The Brew House (4 distinct cafe & roastery photos)
import tplCafeBrewImg from '../assets/images/tpl_cafe_brew_1795619397127.jpg';
import tplCafeBakeryImg from '../assets/images/tpl_cafe_bakery_1795620023416.jpg';
import tplCafeCourtyardImg from '../assets/images/tpl_cafe_courtyard_1795620024323.jpg';
import tplCafeBeansImg from '../assets/images/tpl_cafe_beans_1795620024397.jpg';

// 3. PixelArena Esports (4 distinct gaming & esports photos)
import tplEsportsArenaImg from '../assets/images/tpl_esports_arena_1795619397378.jpg';
import tplEsportsPs5Img from '../assets/images/tpl_esports_ps5_1795620024716.jpg';
import tplEsportsSimImg from '../assets/images/tpl_esports_sim_1795620026093.jpg';
import tplEsportsTrophyImg from '../assets/images/tpl_esports_trophy_1795620025722.jpg';

// 4. Arogya Dental & Skin Care (4 distinct dental & dermatology photos)
import tplDentalClinicImg from '../assets/images/tpl_dental_clinic_1795619397110.jpg';
import tplClinicSterileImg from '../assets/images/tpl_clinic_sterile_1795620066246.jpg';
import tplClinicDermaImg from '../assets/images/tpl_clinic_derma_1795620026462.jpg';
import tplClinicLoungeImg from '../assets/images/tpl_clinic_lounge_1795620027051.jpg';

// 5. Vastra Handloom Studio (4 distinct handloom & bridal atelier photos)
import tplSilkBoutiqueImg from '../assets/images/tpl_silk_boutique_1795619397900.jpg';
import tplBoutiqueBridalImg from '../assets/images/tpl_boutique_bridal_1795620027542.jpg';
import tplBoutiqueLoomImg from '../assets/images/tpl_boutique_loom_1795620127009.jpg';
import tplBoutiqueGiftImg from '../assets/images/tpl_boutique_gift_1795620028407.jpg';

// 6. Aura Hair & Bridal Studio (4 distinct salon & head spa photos)
import tplHairSalonImg from '../assets/images/tpl_hair_salon_1795619398884.jpg';
import tplSalonHairImg from '../assets/images/tpl_salon_hair_1795620067743.jpg';
import tplSalonHeadspaImg from '../assets/images/tpl_salon_headspa_1795620066825.jpg';
import tplSalonNailsImg from '../assets/images/tpl_salon_nails_1795620029659.jpg';

// 7. Vidya Spark Academy (4 distinct coaching & study photos)
import tplCoachingClassImg from '../assets/images/tpl_coaching_class_1795619399271.jpg';
import tplAcademyBooksImg from '../assets/images/tpl_academy_books_1795620066377.jpg';
import tplAcademyDoubtImg from '../assets/images/tpl_academy_doubt_1795620067170.jpg';
import tplAcademyTestlabImg from '../assets/images/tpl_academy_testlab_1795620066803.jpg';

// 8. Swad Darbar Kitchen (4 distinct Indian culinary photos)
import tplIndianThaliImg from '../assets/images/tpl_indian_thali_1795619399992.jpg';
import tplFoodBiryaniImg from '../assets/images/tpl_food_biryani_1795620066665.jpg';
import tplFoodDiningImg from '../assets/images/tpl_food_dining_1795620066001.jpg';
import tplFoodSweetsImg from '../assets/images/tpl_food_sweets_1795620180793.jpg';

// 9. Digital Hub & Care (4 distinct laptop, repair & accessories photos)
import tplTechLaptopsImg from '../assets/images/tpl_tech_laptops_1795619400929.jpg';
import tplTechRepairImg from '../assets/images/tpl_tech_repair_1795620066304.jpg';
import tplTechAccessoriesImg from '../assets/images/tpl_tech_accessories_1795620069203.jpg';
import tplTechFleetImg from '../assets/images/tpl_tech_fleet_1795620066520.jpg';

// 10. Nirman Spaces & Homes (4 distinct interior & residential photos)
import tplHomeInteriorImg from '../assets/images/tpl_home_interior_1795619400631.jpg';
import tplInteriorKitchenImg from '../assets/images/tpl_interior_kitchen_1795620066636.jpg';
import tplInteriorWardrobeImg from '../assets/images/tpl_interior_wardrobe_1795620067354.jpg';
import tplInteriorVillaImg from '../assets/images/tpl_interior_villa_1795620126089.jpg';

export const TEMPLATE_SAMPLE_IMAGES: Record<TemplateId, string> = {
  'fitzone-gym': tplGymFloorImg,
  'brew-house-cafe': tplCafeBrewImg,
  'pixel-arena-gaming': tplEsportsArenaImg,
  'arogya-clinic': tplDentalClinicImg,
  'vastra-boutique': tplSilkBoutiqueImg,
  'aura-salon': tplHairSalonImg,
  'vidya-coaching': tplCoachingClassImg,
  'swad-restaurant': tplIndianThaliImg,
  'sharma-electronics': tplTechLaptopsImg,
  'ghar-interiors': tplHomeInteriorImg,
};

export const TEMPLATE_PRESET_IMAGES: Record<TemplateId, Record<string, string>> = {
  'fitzone-gym': {
    'iron-floor': tplGymFloorImg,
    'hiit-zone': tplGymTurfImg,
    'daylight-gym': tplGymMorningImg,
  },
  'brew-house-cafe': {
    'espresso-bar': tplCafeBrewImg,
    'bakery-counter': tplCafeBakeryImg,
    'courtyard-seating': tplCafeCourtyardImg,
  },
  'pixel-arena-gaming': {
    'esports-stage': tplEsportsArenaImg,
    'console-lounge': tplEsportsPs5Img,
    'vr-sim': tplEsportsSimImg,
  },
  'arogya-clinic': {
    'bright-suite': tplDentalClinicImg,
    'derma-lab': tplClinicDermaImg,
    'family-lounge': tplClinicLoungeImg,
  },
  'vastra-boutique': {
    'silk-drape': tplSilkBoutiqueImg,
    'bridal-atelier': tplBoutiqueBridalImg,
    'loom-craft': tplBoutiqueLoomImg,
  },
  'aura-salon': {
    'bridal-studio': tplHairSalonImg,
    'hair-atelier': tplSalonHairImg,
    'ayurveda-spa': tplSalonHeadspaImg,
  },
  'vidya-coaching': {
    'smart-classroom': tplCoachingClassImg,
    'test-series': tplAcademyTestlabImg,
    'doubt-desk': tplAcademyDoubtImg,
  },
  'swad-restaurant': {
    'royal-thali': tplIndianThaliImg,
    'dum-biryani': tplFoodBiryaniImg,
    'family-dining': tplFoodDiningImg,
  },
  'sharma-electronics': {
    'workstation-lab': tplTechLaptopsImg,
    'repair-bench': tplTechRepairImg,
    'accessories-wall': tplTechAccessoriesImg,
  },
  'ghar-interiors': {
    'modern-living': tplHomeInteriorImg,
    'modular-kitchen': tplInteriorKitchenImg,
    'villa-exteriors': tplInteriorVillaImg,
  },
};

export const TEMPLATE_GALLERY_IMAGES: Record<TemplateId, [string, string, string, string]> = {
  'fitzone-gym': [tplGymFloorImg, tplGymTurfImg, tplGymMorningImg, tplGymShakebarImg],
  'brew-house-cafe': [tplCafeBrewImg, tplCafeBakeryImg, tplCafeCourtyardImg, tplCafeBeansImg],
  'pixel-arena-gaming': [tplEsportsArenaImg, tplEsportsPs5Img, tplEsportsSimImg, tplEsportsTrophyImg],
  'arogya-clinic': [tplDentalClinicImg, tplClinicSterileImg, tplClinicDermaImg, tplClinicLoungeImg],
  'vastra-boutique': [tplSilkBoutiqueImg, tplBoutiqueBridalImg, tplBoutiqueLoomImg, tplBoutiqueGiftImg],
  'aura-salon': [tplSalonHairImg, tplHairSalonImg, tplSalonHeadspaImg, tplSalonNailsImg],
  'vidya-coaching': [tplCoachingClassImg, tplAcademyBooksImg, tplAcademyDoubtImg, tplAcademyTestlabImg],
  'swad-restaurant': [tplIndianThaliImg, tplFoodBiryaniImg, tplFoodDiningImg, tplFoodSweetsImg],
  'sharma-electronics': [tplTechFleetImg, tplTechRepairImg, tplTechLaptopsImg, tplTechAccessoriesImg],
  'ghar-interiors': [tplHomeInteriorImg, tplInteriorKitchenImg, tplInteriorWardrobeImg, tplInteriorVillaImg],
};

export function getTemplatePresetImage(templateId: TemplateId, presetId: string): string {
  return TEMPLATE_PRESET_IMAGES[templateId]?.[presetId] || TEMPLATE_SAMPLE_IMAGES[templateId] || '';
}

export function getTemplateGalleryImage(templateId: TemplateId, index: number): string {
  const gallerySet = TEMPLATE_GALLERY_IMAGES[templateId];
  if (!gallerySet) {
    return TEMPLATE_SAMPLE_IMAGES[templateId] || '';
  }
  return gallerySet[((index % 4) + 4) % 4];
}
