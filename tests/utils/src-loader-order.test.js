/* global assert, suite, test */
import * as srcLoader from 'utils/src-loader.js';

suite('utils.src-loader cubemap face order', function () {
  test('preserves face order when HEAD requests finish in reverse order', function () {
    var requests = [];
    var xhr = this.sinon.useFakeXMLHttpRequest();
    xhr.onCreate = function (request) { requests.push(request); };
    var urls = ['right', 'left', 'top', 'bottom', 'front', 'back'];
    var callback = this.sinon.spy();

    srcLoader.validateEnvMapSrc(urls.map(function (url) { return 'url(' + url + ')'; }).join(', '), callback);
    assert.equal(requests.length, 6);
    for (var i = requests.length - 1; i > 0; i--) {
      requests[i].respond(200, {'Content-Type': 'image/png'}, '');
      assert.notOk(callback.called);
    }
    requests[0].respond(200, {'Content-Type': 'image/png'}, '');

    assert.equal(callback.callCount, 1);
    assert.deepEqual(callback.firstCall.args[0], urls);
  });

  test('preserves face order with synchronous and asynchronous validation mixed', function () {
    var requests = [];
    var xhr = this.sinon.useFakeXMLHttpRequest();
    xhr.onCreate = function (request) { requests.push(request); };
    var urls = ['right', 'left.png', 'top', 'bottom.png', 'front', 'back.png'];
    var callback = this.sinon.spy();

    srcLoader.validateEnvMapSrc(urls.map(function (url) { return 'url(' + url + ')'; }).join(', '), callback);
    assert.equal(requests.length, 3);
    assert.notOk(callback.called);
    requests[2].respond(200, {'Content-Type': 'image/png'}, '');
    requests[0].respond(200, {'Content-Type': 'image/png'}, '');
    assert.notOk(callback.called);
    requests[1].respond(200, {'Content-Type': 'image/png'}, '');

    assert.equal(callback.callCount, 1);
    assert.deepEqual(callback.firstCall.args[0], urls);
  });
});
