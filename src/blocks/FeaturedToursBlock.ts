// import { Block } from 'payload/types'

// export const FeaturedToursBlock: Block = {
//   slug: 'featuredTours',
//   labels: {
//     singular: 'Featured Tours',
//     plural: 'Featured Tours',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       localized: true,
//     },
//     {
//       name: 'subtitle',
//       type: 'text',
//       localized: true,
//     },
//     {
//       name: 'displayType',
//       type: 'select',
//       defaultValue: 'manual',
//       options: [
//         { label: 'Manual Selection', value: 'manual' },
//         { label: 'Auto (Featured)', value: 'auto' },
//       ],
//     },
//     {
//       name: 'tours',
//       type: 'relationship',
//       relationTo: 'tours',
//       hasMany: true,
//       admin: {
//         condition: (data, siblingData) => siblingData?.displayType === 'manual',
//       },
//     },
//     {
//       name: 'limit',
//       type: 'number',
//       defaultValue: 3,
//       min: 1,
//       max: 12,
//       admin: {
//         condition: (data, siblingData) => siblingData?.displayType === 'auto',
//       },
//     },
//     {
//       name: 'showCTA',
//       type: 'checkbox',
//       defaultValue: true,
//     },
//     {
//       name: 'ctaLabel',
//       type: 'text',
//       localized: true,
//       admin: {
//         condition: (data, siblingData) => siblingData?.showCTA,
//       },
//     },
//     {
//       name: 'ctaUrl',
//       type: 'text',
//       admin: {
//         condition: (data, siblingData) => siblingData?.showCTA,
//       },
//     },
//   ],
// }
