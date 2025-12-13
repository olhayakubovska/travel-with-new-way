// import { CollectionConfig } from 'payload/types'

// export const Tours: CollectionConfig = {
//   slug: 'tours',
//   admin: {
//     useAsTitle: 'title',
//     defaultColumns: ['title', 'destination', 'price', 'status'],
//     group: 'Content',
//   },
//   access: {
//     read: () => true,
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'slug',
//       type: 'text',
//       required: true,
//       unique: true,
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'status',
//       type: 'select',
//       required: true,
//       defaultValue: 'draft',
//       options: [
//         { label: 'Draft', value: 'draft' },
//         { label: 'Published', value: 'published' },
//         { label: 'Archived', value: 'archived' },
//       ],
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'featured',
//       type: 'checkbox',
//       defaultValue: false,
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'heroImage',
//       type: 'upload',
//       relationTo: 'media',
//       required: true,
//     },
//     {
//       name: 'heroVideo',
//       type: 'upload',
//       relationTo: 'media',
//     },
//     {
//       name: 'destination',
//       type: 'relationship',
//       relationTo: 'destinations',
//       required: true,
//       hasMany: false,
//     },
//     {
//       name: 'categories',
//       type: 'relationship',
//       relationTo: 'categories',
//       hasMany: true,
//     },
//     {
//       name: 'description',
//       type: 'richText',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'highlights',
//       type: 'array',
//       localized: true,
//       fields: [
//         {
//           name: 'highlight',
//           type: 'text',
//           required: true,
//         },
//       ],
//     },
//     {
//       name: 'pricing',
//       type: 'group',
//       fields: [
//         {
//           name: 'price',
//           type: 'number',
//           required: true,
//           min: 0,
//         },
//         {
//           name: 'currency',
//           type: 'select',
//           required: true,
//           defaultValue: 'USD',
//           options: [
//             { label: 'USD', value: 'USD' },
//             { label: 'EUR', value: 'EUR' },
//             { label: 'UAH', value: 'UAH' },
//           ],
//         },
//         {
//           name: 'deposit',
//           type: 'number',
//           min: 0,
//         },
//       ],
//     },
//     {
//       name: 'duration',
//       type: 'group',
//       fields: [
//         {
//           name: 'days',
//           type: 'number',
//           required: true,
//           min: 1,
//         },
//         {
//           name: 'nights',
//           type: 'number',
//           min: 0,
//         },
//       ],
//     },
//     {
//       name: 'groupSize',
//       type: 'group',
//       fields: [
//         {
//           name: 'min',
//           type: 'number',
//           required: true,
//           min: 1,
//         },
//         {
//           name: 'max',
//           type: 'number',
//           required: true,
//           min: 1,
//         },
//       ],
//     },
//     {
//       name: 'difficulty',
//       type: 'select',
//       options: [
//         { label: 'Easy', value: 'easy' },
//         { label: 'Moderate', value: 'moderate' },
//         { label: 'Challenging', value: 'challenging' },
//         { label: 'Difficult', value: 'difficult' },
//       ],
//     },
//     {
//       name: 'itinerary',
//       type: 'array',
//       required: true,
//       localized: true,
//       fields: [
//         {
//           name: 'day',
//           type: 'number',
//           required: true,
//         },
//         {
//           name: 'title',
//           type: 'text',
//           required: true,
//         },
//         {
//           name: 'location',
//           type: 'text',
//           required: true,
//         },
//         {
//           name: 'description',
//           type: 'richText',
//           required: true,
//         },
//         {
//           name: 'activities',
//           type: 'array',
//           fields: [
//             {
//               name: 'activity',
//               type: 'text',
//             },
//           ],
//         },
//         {
//           name: 'meals',
//           type: 'group',
//           fields: [
//             {
//               name: 'breakfast',
//               type: 'checkbox',
//               defaultValue: false,
//             },
//             {
//               name: 'lunch',
//               type: 'checkbox',
//               defaultValue: false,
//             },
//             {
//               name: 'dinner',
//               type: 'checkbox',
//               defaultValue: false,
//             },
//           ],
//         },
//         {
//           name: 'accommodation',
//           type: 'text',
//         },
//       ],
//     },
//     {
//       name: 'inclusions',
//       type: 'array',
//       localized: true,
//       fields: [
//         {
//           name: 'item',
//           type: 'text',
//           required: true,
//         },
//       ],
//     },
//     {
//       name: 'exclusions',
//       type: 'array',
//       localized: true,
//       fields: [
//         {
//           name: 'item',
//           type: 'text',
//           required: true,
//         },
//       ],
//     },
//     {
//       name: 'whatToBring',
//       type: 'array',
//       localized: true,
//       fields: [
//         {
//           name: 'item',
//           type: 'text',
//           required: true,
//         },
//       ],
//     },
//     {
//       name: 'gallery',
//       type: 'array',
//       fields: [
//         {
//           name: 'image',
//           type: 'upload',
//           relationTo: 'media',
//           required: true,
//         },
//         {
//           name: 'caption',
//           type: 'text',
//           localized: true,
//         },
//       ],
//     },
//     {
//       name: 'dates',
//       type: 'array',
//       fields: [
//         {
//           name: 'startDate',
//           type: 'date',
//           required: true,
//         },
//         {
//           name: 'endDate',
//           type: 'date',
//           required: true,
//         },
//         {
//           name: 'availableSpots',
//           type: 'number',
//           required: true,
//           min: 0,
//         },
//         {
//           name: 'price',
//           type: 'number',
//         },
//         {
//           name: 'status',
//           type: 'select',
//           defaultValue: 'available',
//           options: [
//             { label: 'Available', value: 'available' },
//             { label: 'Limited', value: 'limited' },
//             { label: 'Sold Out', value: 'soldout' },
//             { label: 'Cancelled', value: 'cancelled' },
//           ],
//         },
//       ],
//     },
//     {
//       name: 'requirements',
//       type: 'group',
//       localized: true,
//       fields: [
//         {
//           name: 'physicalFitness',
//           type: 'richText',
//         },
//         {
//           name: 'ageRestrictions',
//           type: 'text',
//         },
//         {
//           name: 'experience',
//           type: 'richText',
//         },
//       ],
//     },
//     {
//       name: 'cancellationPolicy',
//       type: 'richText',
//       localized: true,
//     },
//     {
//       name: 'seo',
//       type: 'group',
//       fields: [
//         {
//           name: 'title',
//           type: 'text',
//           localized: true,
//         },
//         {
//           name: 'description',
//           type: 'textarea',
//           localized: true,
//         },
//         {
//           name: 'keywords',
//           type: 'text',
//           localized: true,
//         },
//         {
//           name: 'ogImage',
//           type: 'upload',
//           relationTo: 'media',
//         },
//       ],
//     },
//   ],
//   timestamps: true,
// }
