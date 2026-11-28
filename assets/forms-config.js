/* Shared form config.
   endpoint: bound Apps Script web app "Ideaflair intake" (deployed by Katherine).
   format is "form" (application/x-www-form-urlencoded + mode:no-cors), not "json",
   because the Apps Script web app does not send CORS headers. A JSON POST from
   the browser would be blocked by the preflight. Code.gs doPost already parses
   both form-encoded bodies (e.parameter) and JSON.
   autoEmail stays false: the script emails info@, not a copy to the visitor. */
window.IDEAFLAIR_FORMS=window.IDEAFLAIR_FORMS||{endpoint:"https://script.google.com/macros/s/AKfycbz6vyk5hng_PbxlbmBblq4yJsxm5J5NIiCqNeIllnx4_c3MRXqy8ItgVnAJGb76XlGElA/exec",format:"form",autoEmail:false,bookingUrl:"",inbox:"info@ideaflair.com"};
