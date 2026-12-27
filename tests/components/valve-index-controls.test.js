/* global assert, suite, test, THREE */
import { elFactory } from '../helpers.js';

suite('valve-index-controls', function () {
  ['left', 'right'].forEach(function (hand) {
    test('applies the model offsets for the ' + hand + ' hand', async function () {
      var el = await elFactory();
      var model = new THREE.Group();
      var trigger = new THREE.Object3D();
      trigger.name = 'trigger';
      model.add(trigger);

      el.setAttribute('valve-index-controls', {hand: hand});
      el.components['valve-index-controls'].addEventListeners();
      el.emit('model-loaded', {model: model});

      assert.deepEqual(model.position.toArray(), [0, -0.05, 0.06]);
      assert.deepEqual(model.rotation.toArray(), [Math.PI / 3, 0, 0, 'XYZ']);
    });
  });
});
