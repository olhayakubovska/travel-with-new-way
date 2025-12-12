// import { CollectionConfig } from 'payload/types'

// export const Bookings: CollectionConfig = {
//   slug: 'bookings',
//   admin: {
//     useAsTitle: 'bookingNumber',
//     defaultColumns: ['bookingNumber', 'tour', 'customerName', 'status', 'createdAt'],
//     group: 'Commerce',
//   },
//   fields: [
//     {
//       name: 'bookingNumber',
//       type: 'text',
//       required: true,
//       unique: true,
//       admin: {
//         readOnly: true,
//       },
//     },
//     {
//       name: 'status',
//       type: 'select',
//       required: true,
//       defaultValue: 'pending',
//       options: [
//         { label: 'Pending', value: 'pending' },
//         { label: 'Confirmed', value: 'confirmed' },
//         { label: 'Paid', value: 'paid' },
//         { label: 'Cancelled', value: 'cancelled' },
//         { label: 'Completed', value: 'completed' },
//       ],
//       admin: {
//         position: 'sidebar',
//       },
//     },
//     {
//       name: 'tour',
//       type: 'relationship',
//       relationTo: 'tours',
//       required: true,
//     },
//     {
//       name: 'tourDate',
//       type: 'date',
//       required: true,
//     },
//     {
//       name: 'numberOfPeople',
//       type: 'number',
//       required: true,
//       min: 1,
//     },
//     {
//       name: 'customerInfo',
//       type: 'group',
//       fields: [
//         {
//           name: 'name',
//           type: 'text',
//           required: true,
//         },
//         {
//           name: 'email',
//           type: 'email',
//           required: true,
//         },
//         {
//           name: 'phone',
//           type: 'text',
//           required: true,
//         },
//         {
//           name: 'address',
//           type: 'textarea',
//         },
//         {
//           name: 'emergencyContact',
//           type: 'group',
//           fields: [
//             {
//               name: 'name',
//               type: 'text',
//             },
//             {
//               name: 'phone',
//               type: 'text',
//             },
//             {
//               name: 'relationship',
//               type: 'text',
//             },
//           ],
//         },
//       ],
//     },
//     {
//       name: 'participants',
//       type: 'array',
//       fields: [
//         {
//           name: 'name',
//           type: 'text',
//           required: true,
//         },
//         {
//           name: 'age',
//           type: 'number',
//         },
//         {
//           name: 'dietaryRestrictions',
//           type: 'textarea',
//         },
//         {
//           name: 'medicalConditions',
//           type: 'textarea',
//         },
//       ],
//     },
//     {
//       name: 'pricing',
//       type: 'group',
//       fields: [
//         {
//           name: 'totalAmount',
//           type: 'number',
//           required: true,
//         },
//         {
//           name: 'depositAmount',
//           type: 'number',
//         },
//         {
//           name: 'depositPaid',
//           type: 'checkbox',
//           defaultValue: false,
//         },
//         {
//           name: 'fullPaymentPaid',
//           type: 'checkbox',
//           defaultValue: false,
//         },
//         {
//           name: 'currency',
//           type: 'select',
//           defaultValue: 'USD',
//           options: [
//             { label: 'USD', value: 'USD' },
//             { label: 'EUR', value: 'EUR' },
//             { label: 'UAH', value: 'UAH' },
//           ],
//         },
//       ],
//     },
//     {
//       name: 'specialRequests',
//       type: 'textarea',
//     },
//     {
//       name: 'notes',
//       type: 'textarea',
//       admin: {
//         description: 'Internal notes (not visible to customer)',
//       },
//     },
//   ],
//   timestamps: true,
//   hooks: {
//     beforeChange: [
//       async ({ data, operation }) => {
//         if (operation === 'create') {
//           data.bookingNumber = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
//         }
//         return data
//       },
//     ],
//   },
// }
