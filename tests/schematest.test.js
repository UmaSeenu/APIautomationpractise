const ExpectedSchema = require('../schemapayload/expectedpayload.json');
const Ajv = require("ajv");
const addFormats = require("ajv-formats");

test('Validate JSON against schema', () => {
const ajv = new Ajv();
addFormats(ajv);


 const validate = ajv.compile(ExpectedSchema);
 const actualResponse=[
  {
    "id": "e06342ac-5166-4c21-838f-f11231591ee6",
    "basicDetails": {
      "firstName": "test",
      "middleName": null,
      "lastName": "spellcheck",
      "dateOfBirth": "1990-09-09",
      "gender": "Female",
      "maritalStatus": null
    },
    "certifications": [
      {
        "name": null,
        "monthOfCertification": null,
        "yearOfCertification": null
      }
    ],
    "contactDetails": {
      "primaryEmail": {
        "email": "uma.vadde@team-lease.co.in",
        "isVerified": false
      },
      "primaryMobileNumber": {
        "countryCode": "0091",
        "mobileNumber": "9972393809",
        "isVerified": false
      }
    },
    "educationDetails": [
      {
        "courseName": null,
        "educationLevel": "Graduate",
        "grade": null,
        "institute": null,
        "courseType": null,
        "isHighestQualification": true,
        "monthOfCompletion": null,
        "specialization": null,
        "university": null,
        "yearOfCompletion": null,
        "gradeType": null
      }
    ],
    "experienceDetails": {
      "totalMonthsOfExperience": 4,
      "employmentHistory": [
        {
          "employmentType": null,
          "endMonth": null,
          "endYear": null,
          "industry": null,
          "isCurrentJob": null,
          "jobTitle": null,
          "organisationName": null,
          "payrollCompanyName": null,
          "role": null,
          "startMonth": null,
          "startYear": null,
          "workingHours": null
        }
      ]
    },
    "jobMatchingPreferences": {
      "currentAnnualCTC": 400000,
      "employmentTypePreference": null,
      "expectedAnnualCTC": null,
      "noticePeriod": null,
      "isAlumni": null,
      "isAssociate": null,
      "preferredLocations": null,
      "variableComponentInCurrentAnnualCTC": null
    },
    "mappingIDs": [
      {
        "id": null,
        "type": null
      }
    ],
    "metadata": {
      "createdAt": "2025-07-18T10:50:08.835Z",
      "updatedAt": "2025-07-18T10:50:08.835Z",
      "createdBy": "rbac-recruiter",
      "updatedBy": "rbac-recruiter",
      "partnerSiteId": "4",
      "isManuallyReviewed": false,
      "profileScore": 0,
      "profileSourceChannel": "Single",
      "source": "Self Sourced",
      "latestDateOfExit": null,
      "latestDateOfJoining": null,
      "createdByPersonaType": "",
      "attributedEventId": null
    },
    "personalDetails": {
      "bloodGroup": null,
      "caste": null,
      "hasDrivingLicense": true,
      "hasOwnVehicle": null,
      "heightInCms": null,
      "hobbies": null,
      "languages": [
        "English"
      ],
      "religion": null,
      "vision": null,
      "weightInKgs": null,
      "fathersName": null,
      "mothersName": null
    },
    "resumes": {
      "latestResume": {
        "documentId": null,
        "filename": null,
        "updatedAt": null,
        "isResumeParsed": false
      },
      "otherResumes": [
        {
          "documentId": null,
          "filename": null,
          "updatedAt": null,
          "isResumeParsed": false
        }
      ]
    },
    "skills": [
      {
        "name": "Java",
        "totalMonthsOfExperience": null,
        "proficiencyLevel": null
      }
    ],
    "isFresher": null,
    "hasPFAccount": null,
    "intrestedInApprenticeship": null,
    "personalPhoto": null,
    "emergencyContact": null,
    "summary": null,
    "addresses": {
      "currentAddress": {
        "address": null,
        "city": "Bengaluru",
        "country": null,
        "latitude": "12.907511599999999",
        "longitude": "77.695677599999996",
        "pincode": "560035",
        "state": "Karnataka"
      },
      "permanentAddress": {
        "address": null,
        "city": null,
        "country": null,
        "latitude": null,
        "longitude": null,
        "pincode": null,
        "state": null
      },
      "communicationAddress": {
        "address": null,
        "city": null,
        "country": null,
        "latitude": null,
        "longitude": null,
        "pincode": null,
        "state": null
      }
    },
    "webLinks": [
      {
        "link": null,
        "type": null
      }
    ]
  }
];
        const valid = validate((actualResponse));

        if (valid) {
  console.log("✅ JSON is valid!");
} else {
  console.log("❌ JSON validation errors:", validate.errors);
}

});
