/**
 * SOURCE OF TRUTH — copied verbatim from the training notebook (cell 12, `VOCAB`).
 * class: [French word with article, situational phrase]
 * Do not edit here without editing the notebook.
 */
export const VOCAB: Record<string, readonly [string, string]> = {
  bixi_bike: ['un vélo BIXI', 'Je voudrais louer un vélo BIXI.'],
  bixi_station: ['une station BIXI', 'Où est la station BIXI la plus proche ?'],
  stop_sign: ["un panneau d'arrêt", 'Il faut faire un arrêt complet ici.'],
  parking_sign: ['un panneau de stationnement', 'Est-ce que je peux me stationner ici ?'],
  parking_post: ['une borne de stationnement', 'Quel est le numéro de la borne ?'],
  stm_metro: ['une station de métro', "Où est l'entrée du métro ?"],
  bus_stop: ["un arrêt d'autobus", 'Quel autobus passe à cet arrêt ?'],
  trash_bin: ['une poubelle', 'Où est la poubelle, s.v.p. ?'],
  hydrant: ['une borne-fontaine', 'Ne stationnez pas devant la borne-fontaine.'],
  bike_lane: ['une piste cyclable', 'Je roule sur la piste cyclable.'],
  storefront_sign: ['une enseigne', 'Comment s’appelle ce magasin ?'],
  construction_fence: ['une clôture de chantier', 'La rue est fermée à cause des travaux.'],
  traffic_cone: ['un cône orange', 'Attention aux cônes orange !'],
  construction_sign: ['un panneau de travaux', 'Il y a un détour à cause des travaux.'],
  crosswalk: ['un passage pour piétons', 'Traversez au passage pour piétons.'],
  mailbox: ['une boîte aux lettres', 'Je dois poster une lettre.'],
  traffic_light: ['un feu de circulation', 'Attendez que le feu soit vert.'],
  street_lamp: ['un lampadaire', 'Les lampadaires s’allument le soir.'],
  patio_heater: ['un chauffe-terrasse', 'On peut se réchauffer près du chauffe-terrasse.'],
}

/** Classes the final trained model (runs_v2 / E2_pretrained_full, best.pt) actually predicts, in output order. */
export const MODEL_CLASSES = [
  'bike_lane', 'bixi_bike', 'bixi_station', 'construction_fence', 'crosswalk', 'hydrant',
  'mailbox', 'parking_sign', 'storefront_sign', 'traffic_cone', 'trash_bin',
] as const
export type ModelClass = (typeof MODEL_CLASSES)[number]

/**
 * SEPARATE CONTENT LAYER (added for the app, not produced by the model and not in the notebook).
 * English glosses, gender and phrase translations, written and reviewed by hand.
 */
export const EXTRA: Record<string, { en: string; phraseEn: string; gender: 'm' | 'f'; hue: string }> = {
  bixi_bike: { en: 'a BIXI bike', phraseEn: 'I would like to rent a BIXI bike.', gender: 'm', hue: '#F16A52' },
  bixi_station: { en: 'a BIXI station', phraseEn: 'Where is the nearest BIXI station?', gender: 'f', hue: '#2547C7' },
  stop_sign: { en: 'a stop sign', phraseEn: 'You have to come to a full stop here.', gender: 'm', hue: '#F16A52' },
  parking_sign: { en: 'a parking sign', phraseEn: 'Can I park here?', gender: 'm', hue: '#2547C7' },
  parking_post: { en: 'a parking pay post', phraseEn: 'What number is on the post?', gender: 'f', hue: '#2547C7' },
  stm_metro: { en: 'a metro station', phraseEn: 'Where is the metro entrance?', gender: 'f', hue: '#2547C7' },
  bus_stop: { en: 'a bus stop', phraseEn: 'Which bus stops here?', gender: 'm', hue: '#2547C7' },
  trash_bin: { en: 'a trash can', phraseEn: 'Where is the trash can, please?', gender: 'f', hue: '#5E8456' },
  hydrant: { en: 'a fire hydrant', phraseEn: "Don't park in front of the fire hydrant.", gender: 'f', hue: '#F16A52' },
  bike_lane: { en: 'a bike lane', phraseEn: 'I ride in the bike lane.', gender: 'f', hue: '#5E8456' },
  storefront_sign: { en: 'a shop sign', phraseEn: 'What is this store called?', gender: 'f', hue: '#C99A12' },
  construction_fence: { en: 'a construction fence', phraseEn: 'The street is closed because of the roadwork.', gender: 'f', hue: '#F16A52' },
  traffic_cone: { en: 'an orange cone', phraseEn: 'Watch out for the orange cones!', gender: 'm', hue: '#E8742A' },
  construction_sign: { en: 'a roadwork sign', phraseEn: "There's a detour because of the roadwork.", gender: 'm', hue: '#E8742A' },
  crosswalk: { en: 'a crosswalk', phraseEn: 'Cross at the crosswalk.', gender: 'm', hue: '#252525' },
  mailbox: { en: 'a mailbox', phraseEn: 'I need to mail a letter.', gender: 'f', hue: '#F16A52' },
  traffic_light: { en: 'a traffic light', phraseEn: 'Wait for the light to turn green.', gender: 'm', hue: '#5E8456' },
  street_lamp: { en: 'a street lamp', phraseEn: 'The street lamps come on in the evening.', gender: 'm', hue: '#252525' },
  patio_heater: { en: 'a patio heater', phraseEn: 'You can warm up near the patio heater.', gender: 'm', hue: '#E8742A' },
}

export type Line = { who: 'A' | 'B'; fr: string; en: string }

/** "On parle ?" — short predefined, reviewed dialogues. Written by hand; the model does not generate them. */
export const DIALOGUES: Partial<Record<ModelClass, Line[]>> = {
  bixi_bike: [
    { who: 'A', fr: 'Excusez-moi, comment on loue un vélo BIXI ?', en: 'Excuse me, how do you rent a BIXI bike?' },
    { who: 'B', fr: "Avec l'application ou à la borne de la station.", en: "With the app or at the station's kiosk." },
    { who: 'A', fr: "Merci ! C'est combien pour un trajet ?", en: 'Thanks! How much is one trip?' },
    { who: 'B', fr: "Ça dépend de la durée, regardez sur l'écran.", en: 'It depends on how long; check the screen.' },
  ],
  bixi_station: [
    { who: 'A', fr: 'Où est la station BIXI la plus proche ?', en: 'Where is the nearest BIXI station?' },
    { who: 'B', fr: 'Au coin de la rue, juste devant le café.', en: 'At the corner, right in front of the café.' },
    { who: 'A', fr: "Est-ce qu'il reste des vélos ?", en: 'Are there any bikes left?' },
    { who: 'B', fr: 'Je pense que oui, il y en avait plusieurs tantôt.', en: 'I think so, there were several earlier.' },
  ],
  crosswalk: [
    { who: 'A', fr: 'On traverse ici ?', en: 'Shall we cross here?' },
    { who: 'B', fr: 'Non, attends ! Traversons au passage pour piétons.', en: "No, wait! Let's cross at the crosswalk." },
    { who: 'A', fr: "D'accord, le feu est vert maintenant.", en: 'OK, the light is green now.' },
  ],
  hydrant: [
    { who: 'A', fr: 'Je peux me stationner ici ?', en: 'Can I park here?' },
    { who: 'B', fr: 'Non, il y a une borne-fontaine juste là.', en: "No, there's a fire hydrant right there." },
    { who: 'A', fr: "Ah oui, je ne l'avais pas vue !", en: "Oh right, I hadn't seen it!" },
  ],
  mailbox: [
    { who: 'A', fr: "Il y a une boîte aux lettres près d'ici ?", en: 'Is there a mailbox near here?' },
    { who: 'B', fr: 'Oui, la boîte rouge au coin de la rue.', en: 'Yes, the red box at the corner.' },
    { who: 'A', fr: 'Parfait, je dois poster une lettre.', en: 'Perfect, I need to mail a letter.' },
  ],
  parking_sign: [
    { who: 'A', fr: 'Est-ce que je peux me stationner ici ?', en: 'Can I park here?' },
    { who: 'B', fr: 'Regarde le panneau : interdit de 7 h 30 à 9 h 30.', en: 'Look at the sign: not allowed from 7:30 to 9:30.' },
    { who: 'A', fr: "Il est 10 h, alors c'est correct !", en: "It's 10 o'clock, so it's fine!" },
  ],
  storefront_sign: [
    { who: 'A', fr: 'Comment s’appelle ce magasin ?', en: 'What is this store called?' },
    { who: 'B', fr: "Regarde l'enseigne au-dessus de la porte.", en: 'Look at the sign above the door.' },
    { who: 'A', fr: "Ah, c'est un dépanneur ! On entre ?", en: "Oh, it's a corner store! Shall we go in?" },
  ],
  traffic_cone: [
    { who: 'A', fr: 'Attention aux cônes orange !', en: 'Watch out for the orange cones!' },
    { who: 'B', fr: 'Encore des travaux ?', en: 'Roadwork again?' },
    { who: 'A', fr: "Eh oui, c'est Montréal !", en: "Yep, that's Montréal!" },
  ],
  trash_bin: [
    { who: 'A', fr: 'Où est la poubelle, s.v.p. ?', en: 'Where is the trash can, please?' },
    { who: 'B', fr: 'Juste là, à côté du bac de recyclage.', en: 'Right there, next to the recycling bin.' },
    { who: 'A', fr: 'Merci beaucoup !', en: 'Thank you very much!' },
  ],
  construction_fence: [
    { who: 'A', fr: 'La rue est fermée ?', en: 'Is the street closed?' },
    { who: 'B', fr: 'Oui, à cause des travaux. Il faut faire le tour.', en: 'Yes, because of the roadwork. We have to go around.' },
    { who: 'A', fr: 'Pas de problème, on prend la prochaine rue.', en: "No problem, we'll take the next street." },
  ],
  bike_lane: [
    { who: 'A', fr: 'Je peux rouler sur le trottoir ?', en: 'Can I ride on the sidewalk?' },
    { who: 'B', fr: "Non, roule sur la piste cyclable, c'est plus sécuritaire.", en: "No, ride in the bike lane, it's safer." },
    { who: 'A', fr: 'Bonne idée, merci !', en: 'Good idea, thanks!' },
  ],
}

export function wordFor(cls: string) {
  const v = VOCAB[cls]
  const x = EXTRA[cls]
  return {
    cls,
    fr: v ? v[0] : cls,
    phrase: v ? v[1] : '',
    en: x?.en ?? '',
    phraseEn: x?.phraseEn ?? '',
    gender: x?.gender,
    hue: x?.hue ?? '#2547C7',
  }
}
export type Word = ReturnType<typeof wordFor>
