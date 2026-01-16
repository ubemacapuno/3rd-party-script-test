(function(){
  'use strict';

  const error = new Error('Test error from third-party script 🧪');
  error.name = 'ThirdPartyTestError';

  error.stack = `ThirdPartyTestError: Test
    at (https://adora-cdn.com/adora-start.js:1:1)
    at (/zulu/z-main.js:1:1)
    at (https://example-test.com/assets/app.js:1:1)`;

  if(typeof window.report_err === 'function'){
    window.report_err(error, 'Third-party test 123');
  } else {
    throw error;
  }
})();
