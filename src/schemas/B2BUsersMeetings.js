/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection);
const Schema = mongoose.Schema;

// --- Begin: B2B Partner Users Meetings Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  user: {type: String, required: false},
  uName: {type: String, required: false},
  uRefID: {type: String, required: false},
  uPrimary: {type: String, required: false},
  userRole: {type: String, required: true}, // User Role: rName
  urSeq: {type: Number, required: true}, // User Role Sequence: rSeq

  b2b: {type: String, required: true},
  b2bName: {type: String, required: true},
  b2bCode: {type: String, required: true},

  org: {type: String, required: true},
  orgName: {type: String, required: true},
  orgCode: {type: String, required: true},
  orgs: {type: [String], required: false}, // Organizations IDs(_id)
  obId: {type: String, required: false}, // Org Branch Record ID
  obName: {type: String, required: false}, // Org Branch Name
  obCode: {type: String, required: false}, // Org Branch Code
  obIds: {type: [String], required: false}, // Org Branches IDs(_id)
  teams: {type: [String], required: false}, // Team._id
  pTeamIDs: {type: [String], required: false}, // ['', '']

  mProvider: {type: String, required: true}, // Meeting Provider: Microsoft Teams, Google Meet, Zoom, Other
  mTitle: {type: String, required: true}, // Meeting Title
  mLink: {type: String, required: true}, // Meeting Link
  mSeq: {type: Number, required: true}, // Meeting Sequence
  mUserID: {type: String, required: false},
  mPassword: {type: String, required: false},
  mNotes: {type: String, required: false}, // Meeting Notes
  mStatus: {type: String, required: true}, // Meeting Status: Active, Inactive

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuType: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true, trim: true}, // Created Users._id
  cuName: {type: String, required: true}, // Created Users.pName
  cDate: {type: Date, required: true}, // Date & Time
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uuType: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true, trim: true}, // Updated Users._id
  uuName: {type: String, required: true}, // Updated Users.pName
  uDate: {type: Date, required: true}, // Date & Time
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
});

schema.index({mProvider: 'text', mTitle: 'text', mLink: 'text', mStatus: 'text'});
schema.index({delFlag: -1, b2b: 1, org: 1, user: 1, mProvider: 1, mTitle: 1}, {unique: true});
schema.index({delFlag: -1, b2b: 1, org: 1, user: 1, mProvider: 1, mLink: 1}, {unique: true});
schema.index({delFlag: -1, b2b: 1, org: 1, user: 1});
schema.index({uDtStr: -1});

module.exports = mongoose.model(config.collB2BUsersMeetings, schema);
// --- End: B2B Partner Users Meetings Schema --- //
