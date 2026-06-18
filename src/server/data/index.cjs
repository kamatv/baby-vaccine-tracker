/* 
requirement - all files to be in JSON only
below code gives error with new json-server versions 
solution1 - instead of single index file created multiple endpoints for each json file.
solution2 - creat jb.json with placeholder file to access the json.
*/
//extension .cjs allows you to treat the code as old CommonJS script 
const babyInformation = require('./babyInfo.json');
const vaccineData = require('./vaccineSchedule.js');
module.exports = () => ({
  todos,
  users
});

// if file is .js extension requires
// import babyInformation from './babyInfo.json' assert { type: 'json' };
// import vaccineData from './vaccineData.js' assert { type: 'json' };
// export default () => ({
//   babyInformation,
//   vaccineData
// });