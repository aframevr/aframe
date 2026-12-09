/* global assert, setup, suite, teardown, test */
import * as helpers from '../helpers.js';
import * as loadingScreen from 'core/scene/loadingScreen.js';

helpers.getSkipCISuite()('loadingScreen', function () {
  suite('setup', function () {
    test('adds title element', function (done) {
      var el = this.el = document.createElement('a-scene');
      document.body.appendChild(el);
      el.addEventListener('loaded', function () {
        assert.ok(el.querySelector('.a-loader-title'));
        done();
      });
    });

    test('does not add title element if loadingScreen is disabled', function (done) {
      var el = this.el = document.createElement('a-scene');
      el.setAttribute('loading-screen', 'enabled: false');
      document.body.appendChild(el);
      el.addEventListener('loaded', function () {
        assert.notOk(el.querySelector('.a-loader-title'));
        done();
      });
    });

    test('adds title element if enabled is true', function (done) {
      var el = this.el = document.createElement('a-scene');
      el.setAttribute('loading-screen', 'enabled: true');
      document.body.appendChild(el);
      el.addEventListener('loaded', function () {
        assert.ok(el.querySelector('.a-loader-title'));
        done();
      });
    });

    teardown(function () {
      document.body.removeChild(this.el);
    });
  });
});

suite('loadingScreen (listeners)', function () {
  var addEventListenerSpy;
  var clock;
  var removeEventListenerSpy;
  var sceneEl;

  function getCanvasSize () { return {width: 100, height: 100}; }

  function createSceneEl () {
    var el = document.createElement('div');
    el.hasLoaded = false;
    el.canvas = document.createElement('canvas');
    el.is = function () { return false; };
    el.renderer = {setSize: function () {}, setAnimationLoop: function () {}, render: function () {}};
    return el;
  }

  function getResizeHandlers (spy) {
    return spy.getCalls()
      .filter(function (call) { return call.args[0] === 'resize'; })
      .map(function (call) { return call.args[1]; });
  }

  setup(function () {
    sceneEl = createSceneEl();
    clock = this.sinon.useFakeTimers();
    addEventListenerSpy = this.sinon.spy(window, 'addEventListener');
    removeEventListenerSpy = this.sinon.spy(window, 'removeEventListener');
  });

  teardown(function () {
    loadingScreen.remove();
  });

  test('removes the window resize listener it added', function () {
    loadingScreen.setup(sceneEl, getCanvasSize);
    clock.tick(200);
    var added = getResizeHandlers(addEventListenerSpy);
    assert.lengthOf(added, 1);
    loadingScreen.remove(sceneEl);
    assert.deepEqual(getResizeHandlers(removeEventListenerSpy), added);
  });

  test('does not add the window resize listener when removed before the delay', function () {
    loadingScreen.setup(sceneEl, getCanvasSize);
    loadingScreen.remove(sceneEl);
    clock.tick(200);
    assert.lengthOf(getResizeHandlers(addEventListenerSpy), 0);
  });

  test('ignores remove from another scene', function () {
    loadingScreen.setup(sceneEl, getCanvasSize);
    loadingScreen.remove(createSceneEl());
    clock.tick(200);
    assert.lengthOf(getResizeHandlers(addEventListenerSpy), 1);
    assert.lengthOf(getResizeHandlers(removeEventListenerSpy), 0);
  });
});
