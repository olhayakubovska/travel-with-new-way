// import { CollectionConfig } from 'payload/types'

// export const PhotoReports: CollectionConfig = {
//   slug: 'photo-reports',
//   admin: {
//     useAsTitle: 'title',
//     defaultColumns: ['title', 'tour', 'date', 'status'],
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
//       name: 'coverImage',
//       type: 'upload',
//       relationTo: 'media',
//       required: true,
//     },
//     {
//       name: 'description',
//       type: 'textarea',
//       localized: true,
//     },
//     {
//       name: 'tour',
//       type: 'relationship',
//       relationTo: 'tours',
//       required: true,
//     },
//     {
//       name: 'date',
//       type: 'date',
//       required: true,
//     },
//     {
//       name: 'photos',
//       type: 'array',
//       required: true,
//       minRows: 1,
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
//         {
//           name: 'location',
//           type: 'text',
//         },
//       ],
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
//       ],
//     },
//   ],
//   timestamps: true,
// }
