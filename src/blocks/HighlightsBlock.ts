// import { Block } from "payload/types";

// export const HighlightsBlock: Block = {
//   slug: "highlights",
//   labels: {
//     singular: "Highlights Section",
//     plural: "Highlights Sections",
//   },
//   fields: [
//     {
//       name: "title",
//       type: "text",
//       localized: true,
//     },
//     {
//       name: "items",
//       type: "array",
//       minRows: 1,
//       maxRows: 6,
//       fields: [
//         {
//           name: "icon",
//           type: "select",
//           options: [
//             { label: "Leaf (Sustainability)", value: "leaf" },
//             { label: "Award (Experience)", value: "award" },
//             { label: "Shield (Safety)", value: "shield" },
//             { label: "Users (Community)", value: "users" },
//             { label: "Map (Destinations)", value: "map" },
//             { label: "Heart (Passion)", value: "heart" },
//           ],
//         },
//         {
//           name: "title",
//           type: "text",
//           required: true,
//           localized: true,
//         },
//         {
//           name: "description",
//           type: "textarea",
//           required: true,
//           localized: true,
//         },
//       ],
//     },
//   ],
// };