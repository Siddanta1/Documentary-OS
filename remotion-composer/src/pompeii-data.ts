export type PompeiiScene = {
  id: string; startSeconds: number; endSeconds: number; sectionId: string;
  label: string; description: string; type: string; hero: boolean;
};

export const POMPEII_SCENES: PompeiiScene[] = [
  {
    "id": "scene_01",
    "startSeconds": 0,
    "endSeconds": 57.89,
    "sectionId": "1.1",
    "label": "The silence",
    "description": "Excavated Pompeian street with intact doorways, shop fronts, and faded wall decoration.",
    "type": "broll",
    "hero": true
  },
  {
    "id": "scene_02",
    "startSeconds": 57.89,
    "endSeconds": 106.87,
    "sectionId": "1.2",
    "label": "A moment suspended",
    "description": "Historically grounded street-level reconstruction of a Pompeian neighbourhood before 79 CE, with shops and distant everyday activity.",
    "type": "generated",
    "hero": true
  },
  {
    "id": "scene_03",
    "startSeconds": 106.87,
    "endSeconds": 141.32,
    "sectionId": "1.3",
    "label": "The question",
    "description": "Geographic map locating Pompeii, the Bay of Naples, and Mount Vesuvius in southern Italy.",
    "type": "animation",
    "hero": false
  },
  {
    "id": "scene_04",
    "startSeconds": 141.32,
    "endSeconds": 186.55,
    "sectionId": "2.1",
    "label": "A Roman town",
    "description": "Wide archaeological view of Pompeii's urban grid beside the Bay of Naples and the Campanian landscape.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_05",
    "startSeconds": 186.55,
    "endSeconds": 237.88,
    "sectionId": "2.2",
    "label": "The public city",
    "description": "The Forum, public baths, theatres, and amphitheatre shown through real site imagery and archival photographs.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_06",
    "startSeconds": 237.88,
    "endSeconds": 291.07,
    "sectionId": "2.3",
    "label": "Behind the doors",
    "description": "Roman house interior with painted walls, courtyard light, domestic objects, and a shop opening onto the street.",
    "type": "generated",
    "hero": false
  },
  {
    "id": "scene_07",
    "startSeconds": 291.07,
    "endSeconds": 332.56,
    "sectionId": "3.1",
    "label": "A familiar landscape",
    "description": "Mount Vesuvius rising above the Bay of Naples, framed against surrounding settlements and cultivated slopes.",
    "type": "broll",
    "hero": true
  },
  {
    "id": "scene_08",
    "startSeconds": 332.56,
    "endSeconds": 373.57,
    "sectionId": "3.2",
    "label": "What people could know",
    "description": "Roman masonry and repaired structures in the Pompeii region, paired with archaeological evidence of earthquake damage.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_09",
    "startSeconds": 373.57,
    "endSeconds": 432.86,
    "sectionId": "3.3",
    "label": "When exactly did it happen?",
    "description": "A restrained two-date timeline showing the traditional August 24, 79 CE date and the autumn alternative, with evidence types separated.",
    "type": "diagram",
    "hero": false
  },
  {
    "id": "scene_10",
    "startSeconds": 432.86,
    "endSeconds": 468.25,
    "sectionId": "4.1",
    "label": "An ordinary day becomes extraordinary",
    "description": "Historically grounded reconstruction of the Plinian eruption column above Vesuvius, viewed from a distant vantage.",
    "type": "generated",
    "hero": true
  },
  {
    "id": "scene_11",
    "startSeconds": 468.25,
    "endSeconds": 514.89,
    "sectionId": "4.2",
    "label": "The falling pumice",
    "description": "Pumice stones and volcanic ash accumulating across a roofline, with close views of porous pumice and damaged structures.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_12",
    "startSeconds": 514.89,
    "endSeconds": 569.96,
    "sectionId": "4.3",
    "label": "Choices under pressure",
    "description": "Overhead Pompeii map with streets gradually obscured by deposits; no imagined individual escape paths.",
    "type": "animation",
    "hero": false
  },
  {
    "id": "scene_13",
    "startSeconds": 569.96,
    "endSeconds": 606.76,
    "sectionId": "5.1",
    "label": "The burden above",
    "description": "Collapsed roof timbers, fallen masonry, and pumice deposits documented at Pompeii.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_14",
    "startSeconds": 606.76,
    "endSeconds": 649.64,
    "sectionId": "5.2",
    "label": "Beyond the falling ash",
    "description": "Scientific cross-section contrasting pumice fall with a pyroclastic current moving downslope from a collapsing eruption column.",
    "type": "diagram",
    "hero": true
  },
  {
    "id": "scene_15",
    "startSeconds": 649.64,
    "endSeconds": 699.09,
    "sectionId": "5.3",
    "label": "The human cost",
    "description": "Human remains and archaeological memorial context at Pompeii, framed respectfully without sensational close-ups.",
    "type": "broll",
    "hero": true
  },
  {
    "id": "scene_16",
    "startSeconds": 699.09,
    "endSeconds": 739.64,
    "sectionId": "6.1",
    "label": "Buried, not erased",
    "description": "Layered geological cross-section showing buildings and streets progressively covered by ash and pumice.",
    "type": "animation",
    "hero": false
  },
  {
    "id": "scene_17",
    "startSeconds": 739.64,
    "endSeconds": 781.59,
    "sectionId": "6.2",
    "label": "What survived",
    "description": "Painted walls, graffiti, pottery, tools, food remains, and household objects shown in archaeological context.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_18",
    "startSeconds": 781.59,
    "endSeconds": 829.63,
    "sectionId": "6.3",
    "label": "The famous plaster casts",
    "description": "Plaster cast beside a cutaway showing a cavity left after organic material decomposed and later filled with plaster.",
    "type": "diagram",
    "hero": false
  },
  {
    "id": "scene_19",
    "startSeconds": 829.63,
    "endSeconds": 879.55,
    "sectionId": "7.1",
    "label": "Putting the story together",
    "description": "Ancient manuscript material associated with Pliny the Younger, paired with a view across the Bay of Naples.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_20",
    "startSeconds": 879.55,
    "endSeconds": 922.44,
    "sectionId": "7.2",
    "label": "The people behind the remains",
    "description": "An anonymized ancient-DNA research graphic and skeletal outline, without unsupported personal labels.",
    "type": "diagram",
    "hero": false
  },
  {
    "id": "scene_21",
    "startSeconds": 922.44,
    "endSeconds": 963.45,
    "sectionId": "7.3",
    "label": "What we cannot know",
    "description": "Excavation layers, objects, and incomplete site records arranged to make unanswered questions visible.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_22",
    "startSeconds": 963.45,
    "endSeconds": 1003.99,
    "sectionId": "8.1",
    "label": "A buried name",
    "description": "Historic photographs of early excavations at Pompeii, followed by present-day views of the excavated streets.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_23",
    "startSeconds": 1003.99,
    "endSeconds": 1048.29,
    "sectionId": "8.2",
    "label": "Archaeology isn't just digging",
    "description": "Archaeologist's hands recording a find, measuring a wall, and documenting stratigraphic layers.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_24",
    "startSeconds": 1048.29,
    "endSeconds": 1079.93,
    "sectionId": "8.3",
    "label": "A city still being studied",
    "description": "Present-day conservation team documenting wall paintings and stabilizing exposed structures at Pompeii.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_25",
    "startSeconds": 1079.93,
    "endSeconds": 1115.78,
    "sectionId": "9.1",
    "label": "More than a disaster",
    "description": "Broad view across Pompeii's streets and neighbourhood blocks, intercut with the approved street-life reconstruction.",
    "type": "broll",
    "hero": true
  },
  {
    "id": "scene_26",
    "startSeconds": 1115.78,
    "endSeconds": 1168.51,
    "sectionId": "9.2",
    "label": "What the ruins teach us",
    "description": "Shop counter, painted wall, cooking vessel, and graffiti inscription, each grounded in a documented Pompeian find.",
    "type": "broll",
    "hero": false
  },
  {
    "id": "scene_27",
    "startSeconds": 1168.51,
    "endSeconds": 1210.7,
    "sectionId": "9.3",
    "label": "The final image",
    "description": "Mount Vesuvius beyond the excavated streets of Pompeii in late light, ending on a wide view of the ancient city.",
    "type": "broll",
    "hero": true
  }
];

export const POMPEII_DURATION_SECONDS = 1210.7;
