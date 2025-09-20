// companyName = [
//     {   id : 1,
//         short_name:"UFL",
//         full_name:"United Facilities & Logistics Private limited",
//     },
//     {   id : 2,
//         short_name:"UFC",
//         full_name:"United Facilities Private limited",
//     },
// ]

// billFrom = [
//     {
//         id: 1,
//         short_name: "DL",
//         full_name: "Delhi",
//         address: "123, ABC Street, New Delhi, 110001",
//         PAN: "ABCDE1234F",
//         GST: "07ABCDE1234F1Z5",
//         state: "Delhi",
//         state_code: "07"
//     },
//     {
//         id: 2,
//         short_name: "HR",
//         full_name: "Haryana",
//         address: "456, XYZ Avenue, Gurugram, Haryana, 122001",
//         PAN: "FGHIJ5678K",
//         GST: "06FGHIJ5678K1Z6",
//         state: "Haryana",
//         state_code: "06"
//     },
//     {
//         id: 3,
//         short_name: "KA",
//         full_name: "Karnataka",
//         address: "789, LMN Road, Bengaluru, Karnataka, 560001",
//         PAN: "KLMNO9012P",
//         GST: "29KLMNO9012P1Z7",
//         state: "Karnataka",
//         state_code: "29"
//     },
//     {
//         id: 4,
//         short_name: "TN",
//         full_name: "Tamil Nadu",
//         address: "321, OPQ Street, Chennai, Tamil Nadu, 600001",
//         PAN: "QRSTU3456V",
//         GST: "33QRSTU3456V1Z8",
//         state: "Tamil Nadu",
//         state_code: "33"
//     },
//     {
//         id: 5,
//         short_name: "TS",
//         full_name: "Telangana",
//         address: "654, RST Avenue, Hyderabad, Telangana, 500001",
//         PAN: "VWXYZ7890A",
//         GST: "36VWXYZ7890A1Z9",
//         state: "Telangana",
//         state_code: "36"
//     },
//     {
//         id: 6,
//         short_name: "UP",
//         full_name: "Uttar Pradesh",
//         address: "987, UVW Road, Lucknow, Uttar Pradesh, 226001",
//         PAN: "BCDEF1234G",
//         GST: "09BCDEF1234G1Z0",
//         state: "Uttar Pradesh",
//         state_code: "09"
//     },
//     {
//         id: 7,
//         short_name: "WB",
//         full_name: "West Bengal",
//         address: "159, XYZ Lane, Kolkata, West Bengal, 700001",
//         PAN: "HIJKL5678M",
//         GST: "19HIJKL5678M1Z1",
//         state: "West Bengal",
//         state_code: "19"
//     }
// ]


// const taxableAmount = [
//     {
//         id: 1,
//         HSN_SAC: "998599",
//         amount: 1000,
//     },
//     {        id: 2,
//         HSN_SAC: "998599",
//         amount: 2000,
//     },
//     {
//         id: 3,
//         HSN_SAC: "998599",
//         amount: 3000,
//     },
//     {
//         id: 4,
//         HSN_SAC: "998599",
//         amount: 4000,
//     }
// ]

// const nonTaxableAmount = [
//     {
//         id: 1,
//         HSN_SAC: "998599",
//         amount: 0,
//     },
// ]


 payload = [
    companyInitial, // 'UFL' or 'UFC'
    billFrom, // e.g. 'DL'
    billTo:{

    },
    placeOfSupply,
    invoiceDate, // e.g. '2025-08-15'
    periodOfService,
    startDate, // e.g. '15/01/2025'
    endDate, // e.g. '15/02/2025'
    rcm, // boolean
    gstPercent:5,
    taxableAmount : [
        {
            id: 1,
            HSN_SAC: "998599",
            amount: 100,
        },
        {        id: 2,
            HSN_SAC: "998599",
            amount: 1000,
        },
       
    ], 
    nonTaxableAmount : [{

    }], // optional, default 0
    remark,
    description,
    group,
    raisedBy, // string - name or identifier of who raised the invoice
    userId // optional - foreign key to users table
 ]