// Pages holds only the compressed pieces. Both UE's cache fill and its
// direct range reads need to resolve to those exact, verified bytes.
const biteGzip = (() => {
  'use strict';
  // Share only the physical download. Cache keys, streamed data, retry, ranges,
  // aborts and all integrity checks stay on the current UE worker's normal path.
  const nativeFetch = ((send, [version, table, hashes]) => {
    const scope = new URL(self.registration.scope);
    if (!scope.pathname.endsWith('/v/' + version + '/') ||
        scope.search || scope.hash || self.location.origin !== scope.origin ||
        self.location.pathname !== scope.pathname + 'sw.js') {
      throw new Error('Unexpected shared worker scope');
    }
    const routes = new Map();
    for (const [i, path] of Object.keys(table).entries()) {
      const record = table[path];
      const base = new URL('../' + record.version + '/', scope);
      const dest = new URL(record.relativepath, base);
      const key = scope.href + path;
      if (base.origin !== scope.origin || base.href === scope.href ||
          !dest.href.startsWith(base.href) || dest.search || dest.hash) {
        throw new Error('Unexpected shared worker route');
      }
      const query = '?v=' + hashes[i];
      routes.set(key + query, dest.href + query);
      if (!path.endsWith('.gzpart')) routes.set(key, dest.href);
    }
    return (input, init) => {
      const url = typeof input === 'string' ? input : input.url || input.href;
      const method = init?.method || input.method || 'GET';
      // UE's HTTP backend can join a directory and name with a double slash.
      const dest = routes.get(url) || (url.startsWith(scope.href) &&
        routes.get(url.replace(/([^:\/])\/{2,}/g, '$1/')));
      if (!dest || (method !== 'GET' && method !== 'HEAD')) return send(input, init);
      // A service worker's own fetch is a direct network fetch. No sibling
      // registration, Cache Storage namespace or page redirect participates.
      const target = input instanceof Request ? new Request(dest, input) : dest;
      return send(target, {...init, mode: 'same-origin', redirect: 'error'});
    };
  })(self.fetch.bind(self), ["0.1.0-efc44949",{"BiteOfLegend/Content/CounterExtras/barrel.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/barrel.json","sha256":"70be719bb5bab2121b559e2473384e37280b1eb3bde543c9622f317f5087fe2b","size":619155,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/block.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/block.json","sha256":"369df635f6c36e4d0e6ac5b21fed0d1e61d090c5d010715ffb1431678d09e30e","size":874645,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/bowl.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/bowl.json","sha256":"39077639f203927b1d8a16b41c54dc7b3520fb54d833e0771d370f7480749c3b","size":789800,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/bread.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/bread.json","sha256":"c9d814d4698ad1db8d36d43a1e3eb2095318a55ec938ebb2ae07f448a6ee17cb","size":1120528,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/chandler.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/chandler.json","sha256":"cb0b00700d9ea0f1687e1d79cd3bcda90483e8e78309134147b0caacd3de630e","size":799239,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/chefspade.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/chefspade.json","sha256":"9c1bc30307fb40061341c103d78374adb7b72bcbbfd1fc43f28e3020a7a8edc3","size":655100,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/chest.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/chest.json","sha256":"467f4f612f03c143dfe75e4f49d3f4c6a61b2cb72b82e3b2314dbdc6d2856489","size":1031583,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/coin.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/coin.json","sha256":"d694b777dece7bed3de98024c257fcadfc2b461826f78a134d0248481ffcd001","size":924208,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/copper.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/copper.json","sha256":"26ddbdb076afbb1ef4a6c65c3fc8205b6d0103cd8a6ff0d53deba310e0950ed4","size":1277798,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/counter.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/counter.json","sha256":"5f16a220c8e3bedf8df08d1e085af61fa24ebe34cce199b50e1e72681d8e5497","size":819696,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/crock.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/crock.json","sha256":"a1243b0286a0113b1831656a3c911d78c2f2318f9cd14a6906e70219581bb24a","size":818036,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/dining.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/dining.json","sha256":"30d00f18748ca05ee96ae9aaac65b92f20cde0c7b97efdc1088d64b1152f8223","size":554079,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/elder.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/elder.json","sha256":"1073fe1e9e094e14c00a1dd95cce3f7816f4be36f6a57435d322ba332b008836","size":754101,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/fork.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/fork.json","sha256":"0c733ed0f5ada05cb5ec280ee323afb07c62b321b8f3ec26065680e915ce6bcb","size":519487,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/frostpearl.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/frostpearl.json","sha256":"30a2623107c89f23a01a370e281bca343aadf6c5b06a0c420d9c0d7ed0aaedd8","size":598327,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/frostshield.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/frostshield.json","sha256":"f5200c2af8defcd2a42579bc11cc90fb47b6fbe3e87a863f54b94ade714d9482","size":655467,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/greens.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/greens.json","sha256":"1a73a1002a3513361623493417fb407ced32358bac6c9fb6bf454275793b43c7","size":1013629,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/harecoin.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/harecoin.json","sha256":"43407abf322fb41d954e875f839d4521726d68dfa5bda14905b8e119b0e38e1c","size":775089,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/hearth.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/hearth.json","sha256":"262812eb4598c55534c2535add57b47bf1e0fe077b8e198177283524871ef5d6","size":1065461,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/icecoin.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/icecoin.json","sha256":"a02ce966060420f2e8b63c3922d1200c67f57e8b56de34ca66b5ebc0701ac4f2","size":804933,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/img0.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/img0.json","sha256":"69200f228cf7a8d0f4e6cfe5bc7180dc61ad14250ef0f95ab5f69376e36a19cf","size":225111,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/img1.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/img1.json","sha256":"361234fb7e62da5a5b25f30499b79dcb42524a0fe094bd9c7e64cafcf01bceb7","size":170447,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/img2.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/img2.json","sha256":"a1df0a2924ff1da26ab2a54174789af43fbdd3da24646d815e8be89bb70ad580","size":212063,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/iron.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/iron.json","sha256":"3af7abfe157055563f5ce9bb84ee4e2607ff4bc3f9f7598d150825846b774dff","size":786493,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/ironpot.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/ironpot.json","sha256":"d4c2a72a975c839fd238a1992bc8fc41d55a198b086b9f1d2fbd5d83a8efe816","size":936845,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/knightcoin.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/knightcoin.json","sha256":"034909c94a9897ac744771fdffe129ec1162870bf1b72e1ed7239469aecd83a8","size":787049,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/lantern.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/lantern.json","sha256":"a98a02799491188cecf30b3ed15e02352a75da90e22e2916f694d238932171c5","size":974867,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/loin.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/loin.json","sha256":"9222f5fe3d2773df7e2e36d5017823c196f0ec03e218509126917e6f99838cd6","size":748657,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/marble.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/marble.json","sha256":"eaa88d6e4d95ea1e21d9a5463efdb5a37749051fb1b40f93a0ad4beba8796c33","size":589007,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/mushsteak.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/mushsteak.json","sha256":"ded2003b4fac286ee74e01481a3cc475abc65264aa0219c611de29a7c26e2fc2","size":933957,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/noodles.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/noodles.json","sha256":"4345771dd6ec46f950218a8a5ea1c68749e9d8b4c74550a11ab014c8398bb3fe","size":970013,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/pea.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/pea.json","sha256":"1c649f5ece77ee38abfa77f4a64b256ec4c2bf00571bb539f6273e8901472bfa","size":820103,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/pitcher.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/pitcher.json","sha256":"c334285becde9175a5ebde77e97ebd50cb749fae2e410810d6c4032decbdd3cd","size":547591,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/plate.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/plate.json","sha256":"218c09cc3194a214c3ab9a397afa55d5b91425972e554baf19e094cd2fe66fcc","size":996917,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/prawnmeat.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/prawnmeat.json","sha256":"0a3428fcfb647db8101dc6631509cf4eacc60365652ca1ac982ce399a0a3c7a6","size":782581,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/provisions.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/provisions.json","sha256":"966402d44131fd855b3f4eb16f4c2208ecb53050cb2cd076ef9512aeaaa160d6","size":1385602,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/range.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/range.json","sha256":"b8ada82812b7a27e891567f1ff34d8f475bd28aff6beb79deb225c2e973c0322","size":1022073,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/rice.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/rice.json","sha256":"f4351f3dd6b869d43aeecd1a2e842fe216d771cb4c09e744bf0b1a0cf0253b75","size":709143,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/scalpel.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/scalpel.json","sha256":"cb15a88b0c928aee108e08adefeeac12f65f9ab89208fcee2d689e2954f65158","size":701515,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/seat.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/seat.json","sha256":"7a94bf84cd73ea5e7c86f8674acae98aec943578b7b4e17ee4666df6100e49ef","size":607426,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/spit.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/spit.json","sha256":"dc814319c97dfcec644a22a3c0f779e636ac5a20762536b924d7a13cf10add21","size":581346,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/spoon.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/spoon.json","sha256":"a2f9c9a66cddeeb60e72cbc995f867ef8eabca803888360cc647c0524f0da5cc","size":606539,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/tart.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/tart.json","sha256":"d3a82776777306aeab36ff9c3acba8bc375e1251c1e505fb0062b85a4bc03506","size":832961,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/tray.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/tray.json","sha256":"9e8f17d2a56d0eb7444c4bc125c6bec414a5c8dd704595ace0aeb3dbe5ea2589","size":739899,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/trophy.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/trophy.json","sha256":"31c9c0b4326b0789551812474015a9c061a771e76ccf6a53fcc7c59a8cd03491","size":651886,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/vault.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/vault.json","sha256":"91c8e1b84102f0bd597bcb3abaa293f1e0f2bd06e22437a41e3bb319b6fcbd60","size":1219833,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/CounterExtras/viol.json":{"relativepath":"BiteOfLegend/Content/CounterExtras/viol.json","sha256":"1b0ac11f3fbfa93b389e519617d3ee1bb379ab1dd803bf78ef37594d9c765707","size":618975,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0000.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0000.gzpart","sha256":"b76c7409b5a70bd4495f53bbcbf5051be91a1118dd85d03fd7643584c14ad541","size":3935802,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0001.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0001.gzpart","sha256":"6201f0f084ac48d75f04e96a8b115f33c08435976122e699c7106f77c421f227","size":4120365,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0002.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0002.gzpart","sha256":"d6cfa5e3b4e1d6cf3d5d8ae94cb2bc3aea60a761da2416bcc82a0c2f3629bbeb","size":4144310,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0003.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0003.gzpart","sha256":"ef0b5b6ab44fde927c28136cd61e298d7020d1f851d81f7700467b810351845f","size":4113468,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0004.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0004.gzpart","sha256":"9f88eaf30895a63a0499d59876e0d55a451a7b0806ee996ade9e7433170fd9f6","size":4165746,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0005.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0005.gzpart","sha256":"616d3fd407de74ca6a46d3213862930acd4d07842ca470fc067927f93c60ae3d","size":4176697,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0006.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0006.gzpart","sha256":"49d873515b4d54343beab8327cb4948d4566d0d5d26ebb3de4cc46baeb66f6b5","size":4148791,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0007.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0007.gzpart","sha256":"68439d569f454842e622e42c5c1187f4035cd899d764b0136ded356197dbe1c0","size":4071202,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0008.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0008.gzpart","sha256":"4883fbe769b6ece5af82c69d19645d052c48345b367b3f21b798bd677b934084","size":4167125,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0009.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0009.gzpart","sha256":"f61f078567dde88a258c85ce154e4d6d22fa2ac9a4ba0cfca9fcfb719eab0620","size":4115461,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0010.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0010.gzpart","sha256":"0adfba92b37f9ffa052b0e9852cc99d53cee7cac192b9aa322f7439e9e459e65","size":4107556,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0011.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0011.gzpart","sha256":"34783d1376dae2c28f9f7ca2ac6a7af86ff98e963868bfe4b83ca0512750bfd6","size":4106634,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0012.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0012.gzpart","sha256":"bfb95b3961ed43b5f388b2c3149e75e462aefce0f0f025567ffb9cc53069c0d3","size":4153741,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0013.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0013.gzpart","sha256":"dac087bf2fc344894fa815686b314df7e045ebc33931bb4554d4c0f39b653d0a","size":4179191,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0014.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0014.gzpart","sha256":"92b4352c634d157c3c397d19ed6ba2507ce53ef0077706b8608050db422444cc","size":4193203,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0015.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0015.gzpart","sha256":"b70c1c4866f1dd68fd4f176bf662eb58db0752723256e8c43bcc284f9e342e99","size":4189057,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0016.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0016.gzpart","sha256":"4f70bffc42013d24cf1674adb98f95f51dd1feb89595f9bb9b1fb15a988ce41e","size":4179594,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0017.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0017.gzpart","sha256":"18b0712ddbff00e8f2a28d138f8a71faa65e58eb9efd036a50ebaa0eb89dca71","size":4157549,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0018.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0018.gzpart","sha256":"d743a63c96c78b5cf84545d1c60c79d5638068fb80200b1dc30bca852b7f2a66","size":4156350,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0019.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0019.gzpart","sha256":"746a4cfd0206e7e699dc31eef64c11a14006a173bf82e36c628b54cecab7be88","size":4169435,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0020.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0020.gzpart","sha256":"34b6f084f29bb61985c6fb9f2cb314fd9b6f69bf372f779e5c3c9c3e6ddfe83c","size":3393765,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0000.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0000.gzpart","sha256":"7ae55826df236f52340c0f916f4b2a69bbf653fef073205c97fcb825b54d5cf4","size":3982283,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0001.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0001.gzpart","sha256":"b4ecf265032bfa98d7a8fe7ee965e1ce885b7e32e9ff1d14ef9294793c2fe05e","size":4112372,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0002.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0002.gzpart","sha256":"c0f4ff9e8dbda15f9bd4978db86fac2f2d71be97167b8f1539582d7568252822","size":4148856,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0003.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0003.gzpart","sha256":"f68e77eecfcddb7ab800845d28b1202232dfc94e974777a5c467a31809896bb8","size":4112362,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0004.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0004.gzpart","sha256":"c8c6ce025136b20597438cdc09bb2a9daaddc57ea73b35ef93cc1188367bd1d3","size":4158588,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0005.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0005.gzpart","sha256":"65d47e7997ecbeb3f51c4acc919161995e1f17956dbe6d0adfab60ef2a4a59fa","size":4176118,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0006.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0006.gzpart","sha256":"0f1035e6c4b402c37856a120d730eefe7cd4ca45a5ce343d79338c22092458fd","size":4132014,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0007.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0007.gzpart","sha256":"3679a15a3147d99dc1724d8c90db782a4b8875b4343f95bd71345149974dcbf9","size":4093654,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0008.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0008.gzpart","sha256":"c4273c254069572ed19424530fc39ad473ffecad60538991ea3a66ead0954b14","size":4187465,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0009.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0009.gzpart","sha256":"53c6881822e1c5a1f8eb24e3f09684a57045dff073b903adc9d9fb0914a26f17","size":4123944,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0010.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0010.gzpart","sha256":"fe0440e2998c4afdfc10c3fb4b899c9d18ea9e1e8b3d69196dcc464caaa41a2a","size":4115131,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0011.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0011.gzpart","sha256":"ca9bc30f41d50092a495cee28a24b428052a61588ec505668ee9ac8935e80c31","size":4109457,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0012.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0012.gzpart","sha256":"6ad1936d43f79344b2c3256845393b5ff7acbb9fd4cda442c7302652583ecd75","size":4193134,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0013.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0013.gzpart","sha256":"a7aefd74e0e01f659604fda4e2bfc688cfc2a133d69cbc9fb1c31c443c7d89a7","size":4194755,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0014.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0014.gzpart","sha256":"cc49726f5445b48824494a16709603f626c308b00c6f497b151ff44eb917ae98","size":4195119,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0015.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0015.gzpart","sha256":"12a4d21bf9d92be2c95d6bfc73505b140e8d2d65d94990e39dbcfcbf04441e24","size":4195567,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0016.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0016.gzpart","sha256":"b99148d9a83c14cbf6b230fc7eb7b5b692f5797de9f687cf5fcd1a894c1af36a","size":4195138,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0017.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0017.gzpart","sha256":"164b5b9e43d3455cd15fef87b12fda07d8f0bec1f5e7e4a6e676fa40555f242b","size":4195602,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0018.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0018.gzpart","sha256":"5587041339bc8494a8a368060b2f194435ffb0f65764ab4163c9a60c6ca030c8","size":4191827,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0019.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0019.gzpart","sha256":"3a7f29899f482768fd94ff7f1acfa32aae77501b661192fe4caaf23d05ece974","size":4190084,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0020.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0020.gzpart","sha256":"46dbb3ae56a26ce989d3f7a8d13188e46e6894d53e9f72917a39f67e69371b20","size":4177301,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0021.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0021.gzpart","sha256":"76c8ecd0750358b83aaed3fc93744c558174ba383c01ab43f24a2602ad33991e","size":4184818,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0022.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0022.gzpart","sha256":"a526142f53eba0f35b26836278939cab79713ee3b1c066f8d484f28de64df3ff","size":4186245,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0023.gzpart":{"relativepath":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0023.gzpart","sha256":"c9cd16f648664ac09910c7e38be9228ee3b2531ff56153304c862776cf221062","size":917682,"version":"0.1.0-5d9ab206"},"BiteOfLegend/Content/Paks/global.ucas":{"relativepath":"BiteOfLegend/Content/Paks/global.ucas","sha256":"374708fff7719dd5979ec875d56cd2286f6d3cf7ec317a3b25632aab28ec37bb","size":16,"version":"0.1.0-5d9ab206"},"Engine/Content/Renderer/TessellationTable.bin":{"relativepath":"Engine/Content/Renderer/TessellationTable.bin","sha256":"edc4f3b628a139c5e185bbaeca661c95c1f427368d3b92892c5cff36c56dd941","size":259568,"version":"0.1.0-5d9ab206"},"pak-parts/085f9dedc05ef7b4ab19f2acfe9e9fa18da587b74a2efc422edce782b22d732d.pak.part0013.gzpart":{"relativepath":"pak-parts/085f9dedc05ef7b4ab19f2acfe9e9fa18da587b74a2efc422edce782b22d732d.pak.part0013.gzpart","sha256":"2f733f51708723990c16fe1a3cca3a5e1aab2bde5cf1da0221955c8c7212b05e","size":4188132,"version":"0.1.0-5d9ab206"},"pak-parts/11381bd00f81b8a8f278b8a99444b7cb5d66dffa3db15c3840cf2c02db90bc3a.pak.part0006.gzpart":{"relativepath":"pak-parts/11381bd00f81b8a8f278b8a99444b7cb5d66dffa3db15c3840cf2c02db90bc3a.pak.part0006.gzpart","sha256":"0494890fb7c1486adc391af07290783d753fb0b7640512d7171d0cbd27a61d33","size":4194510,"version":"0.1.0-5d9ab206"},"pak-parts/14b36ee80c2b022d66c17b365da480496805309ad903fb548e3e6fe1020160cd.pak.part0004.gzpart":{"relativepath":"pak-parts/14b36ee80c2b022d66c17b365da480496805309ad903fb548e3e6fe1020160cd.pak.part0004.gzpart","sha256":"4eda50bdab65aae75022dd91123a09e9d6c3da6c95360a88b3a70b458ff95b06","size":4194403,"version":"0.1.0-5d9ab206"},"pak-parts/2619e46dd0e692c26d0714c40394ecb1d7511829f3f100d79cef354799b9d497.pak.part0008.gzpart":{"relativepath":"pak-parts/2619e46dd0e692c26d0714c40394ecb1d7511829f3f100d79cef354799b9d497.pak.part0008.gzpart","sha256":"1b2caf6d24d3f598397270f1394b44322624c866e83b2df235fa2ee9b01707b0","size":4194168,"version":"0.1.0-5d9ab206"},"pak-parts/36170719a1184fa1e51782bbffec3d6ecb5bdc927e6b534669c9048f7f877caa.pak.part0005.gzpart":{"relativepath":"pak-parts/36170719a1184fa1e51782bbffec3d6ecb5bdc927e6b534669c9048f7f877caa.pak.part0005.gzpart","sha256":"df2d4e4426262974cedec7ba717118b62d04be2dbc94a4e8fb6dde1aedde8ab7","size":4194457,"version":"0.1.0-5d9ab206"},"pak-parts/44a35adcf14898d9de8d80c08c1a3ea794c4b80d348c29c0feb921a1402972e3.pak.part0011.gzpart":{"relativepath":"pak-parts/44a35adcf14898d9de8d80c08c1a3ea794c4b80d348c29c0feb921a1402972e3.pak.part0011.gzpart","sha256":"e167d9bf5c0ca59ece14cb0888ac97d8f6431c2636f53c1ed10dac2abf432867","size":4194799,"version":"0.1.0-5d9ab206"},"pak-parts/6e9f7eae5fd7fa7e634ade15771637654f8bfda4cfc61a885ed2be03540e3442.pak.part0001.gzpart":{"relativepath":"pak-parts/6e9f7eae5fd7fa7e634ade15771637654f8bfda4cfc61a885ed2be03540e3442.pak.part0001.gzpart","sha256":"760acdc9e363344b140d59eeb014f1574115999ee54da1bee6b8be86b6200468","size":4194660,"version":"0.1.0-5d9ab206"},"pak-parts/84df53c893f00cc0d0b2463193fee87ca33963a5d6a85b0b9e0f64b7d247bc5e.pak.part0000.gzpart":{"relativepath":"pak-parts/84df53c893f00cc0d0b2463193fee87ca33963a5d6a85b0b9e0f64b7d247bc5e.pak.part0000.gzpart","sha256":"d3f7fad8ccf49bb9de8986c4dce65f44326325d00c59ea3d3db638db32d74b65","size":4193698,"version":"0.1.0-5d9ab206"},"pak-parts/850f8f9dd4e7f34a6e2acd12d6d4af3cfb7db0717ed734b7104891bc82db5ad2.pak.part0003.gzpart":{"relativepath":"pak-parts/850f8f9dd4e7f34a6e2acd12d6d4af3cfb7db0717ed734b7104891bc82db5ad2.pak.part0003.gzpart","sha256":"85b38f492f8513c6a7af2c01e029020a08eab32fe5b7b33f00335ecb2ebb1034","size":4194798,"version":"0.1.0-5d9ab206"},"pak-parts/8a84e21324a919c0146080c70b24d8e33150e796ece53f396491744265f2501e.pak.part0007.gzpart":{"relativepath":"pak-parts/8a84e21324a919c0146080c70b24d8e33150e796ece53f396491744265f2501e.pak.part0007.gzpart","sha256":"ceca061ffc1b67e42ab5366d5d41523c27ed84fc562a2c8b80a915bc936b1643","size":4194235,"version":"0.1.0-5d9ab206"},"pak-parts/9e951116700028820fc670a6e5586edb99ddb194844ee732b08a6980434d93db.pak.part0002.gzpart":{"relativepath":"pak-parts/9e951116700028820fc670a6e5586edb99ddb194844ee732b08a6980434d93db.pak.part0002.gzpart","sha256":"7d104b3cd521cd6c7826c5b410e114e87a5cf5f464917f3a651ee9ef6bcbb311","size":4194682,"version":"0.1.0-5d9ab206"},"pak-parts/a6c6cbcaf8214a7e8afac3600bf9b4a129ede0a5a184559e2bd3aed6d2ba8034.pak.part0010.gzpart":{"relativepath":"pak-parts/a6c6cbcaf8214a7e8afac3600bf9b4a129ede0a5a184559e2bd3aed6d2ba8034.pak.part0010.gzpart","sha256":"283af8be4730124c5df6d5834bf2bd874ba9084576faf8e81d818d9879913949","size":4194478,"version":"0.1.0-5d9ab206"},"pak-parts/b6cbe16724cf8a01c7a50d1ba8dce620cf44ea8b8c4614d8786ce58f06fa49c7.pak.part0009.gzpart":{"relativepath":"pak-parts/b6cbe16724cf8a01c7a50d1ba8dce620cf44ea8b8c4614d8786ce58f06fa49c7.pak.part0009.gzpart","sha256":"f963967a2efcbcf4048d38c88f9d82918477fc32746205ff21afe96520de3ba9","size":4194542,"version":"0.1.0-5d9ab206"},"pak-parts/d26c5a5a46ddc1d456169e3a9804097c2cf3ee5cddb2a77718759808e639ae90.pak.part0012.gzpart":{"relativepath":"pak-parts/d26c5a5a46ddc1d456169e3a9804097c2cf3ee5cddb2a77718759808e639ae90.pak.part0012.gzpart","sha256":"ae661dd50d12655b6ffd317b48700058c9017493a10d024f774d1f100311ca72","size":4194744,"version":"0.1.0-5d9ab206"},"pak-parts/f03bdd56249ac88b4641cded4160bc8a87361bf053d6e0b6a51d9ab2f7fd86ea.pak.part0014.gzpart":{"relativepath":"pak-parts/f03bdd56249ac88b4641cded4160bc8a87361bf053d6e0b6a51d9ab2f7fd86ea.pak.part0014.gzpart","sha256":"8d54fea301ab7366406bc322880702ed23ce39cf4961639f1c843dac1587d993","size":4023573,"version":"0.1.0-5d9ab206"}},["9dd74ab2739f295b14c79ddbdb4d507d46c4b0dc","752326146a190b25142c2183735e8ef490f1e549","ae6263b2f449d86846b140d099aff7a9183ce0a6","5c7d9a845494bac4ef1aabd4e4b749c665f5177d","edf886ca59e2804444a530c6d22029d84d39854b","ea705f2db0a05b43ed68868cd119d73593847318","cfb60a34b3dd40308f3f254403e51ed8813eef31","e27f72df4a5dcfa8d38e79147a7a5f757fd0e6d0","352e5ce757048e213dab8674621d2cc44b7f47bd","817a39a558a31fb33932ef31c8affc9734b5f18c","5875f0970678a37aaecd4cc34a6fdd1e744f86bf","de260482a63bc03ef75e7548ae46f7652a459ca0","cd127f3f6274f3f6b3f43524d3f6c01d6f467542","7c4110594b34a053a972e5a2e4032c46e694d3a3","76f8d02c849a3257c3f7dbf48cb29b2887e6ad3a","814ad2e2240fb7e58ff87779c26c163d3af6e23e","e8ed18c5552c62b30ea13f0c6212b08e94c8051e","da0127e1a857c17b0d6c96658fd6f5f769da338d","41cfe188ce82ba8d26f25adc9632a66cd8b6d317","48b300108d522b95c98fc4447c9c88d06e00cede","a5146cd82be0eabe8a3fdd81627e5ed8b7b82f51","510612f65c0fa7733dda16804694ba4b6b6516b5","05370eb0e6e8d70f8c6cc2b23a457df742788cd4","d1fe4779247e511d5c6fc1afeba6ea9c9aca2d56","62068b14479f2e2fd569f01b7745dbf9770279ca","31a305223269e983ee432bc6d179913a09b449e2","eda908eae91d8d8ff8dede2ee55f708cf2e40880","a1bcd56e094b3ae29a4082739f4a4123208b1577","6c0e04edcd18d3078a21ce10c7f8733b3e9bdca5","8a89a9d772b94bb2bc29480daedc37cc301bb9af","cc3effc24597fb8f13f964e40c016dad89608c59","3b2a7755ddb61326d3774f781eb90ab2b119b38d","d025408b55749b8a610ec6989e1904fdcb3e7b34","12d7ba13b2da847bd3826e748dd1d13a914d9b60","a3226bd691b70b2e6d72978ca4a4afc03ee235df","b66da68a966ada0aa17049467069b1845c438908","ab0a7924de86bb6bdb4404dffa896d31a817f9c7","367e3799da4d39c05afd221abaf1add979ad438f","667576541dede8e327364829dd1aec89cf031c66","865c03aa3c3cd27a4747a79b65d78941e5f16799","24e065e6cf59868567759d1e88b64c2b53a46305","cfb2172f90667952c862e69e55a5dfb97996abf6","c785f7faa908088cf683abf9cd55406410e312d1","d2ce635c3abd27a3579709f253cd85b07a46971d","41fb8cb562ca28c96f1c52b2fbf6da3062be001d","38355635a37af9822260a75877e57106c057f7da","b55cc7a7dd3ae38e8741add18ede1575068da5b3","f4d34a38b2e4589403f1aa209420d1f0e9e09582","7fe040f89b2be74418222081d2a3efd5f897db6d","4e62f8dd4a82331b520c87979df9bcd5de974695","6214b5d07639ec379df01b567e21fd5bbe545921","0219a20b59e4916d82e34a279cc2795afe928758","6ab41b353f6ae8b7c05acf2ee67e8ce122eb9522","b13c18fd21447d5fb3d4f1bfe80abb9659cd0056","e9553b9aedf6396f6972861fb9a1fa046ec4e423","f884786878681a558ad27f60b89894fe41d6a93b","421c1cb3c3e11d286ffee045da20a937bdbcfb7f","961f90ff2fade2a6658086ea716b9b9934676566","50b7b3f5b6b2d5ef0f7bee46e452e92240b1e847","87d8d2f31dd247fac6e4a11d66dd0516784f7dd0","be8272b5b3053a35366ff38329ba6dcd7df12b02","7c485b91447ba0804e0714f6329ce31e5e944141","3c72db7ea6d49fd143fc14b879c1eb7b92313aca","3b4924144ff39fb8ce56bad4524569c9ca54a34d","7fd7b336df12aaf6cf0a0bac5d52d585cf81b4b2","061e2beced3cc16cbe4f757a3c6e876ce0fb3cba","80fc8ee8f265a916e7242f64e74bf9d27164b964","f787ac312a3abca28bc4b0220cd54c4e38131e38","bacf2a79dd927701e1c83ceaa733dce1bf823aee","8ba978360ca9350abddf7f761368235a5013a3bd","b00c83364e4076b18130545bae3cf82e9aa10541","6a79d4b0d436c89db4008bd773963560a93eea92","08125867bef2eac4d29e40e03ace83eb09a27997","2922d456a78f5ddb39f54a11ddb86191176f6b4e","20cf8414b4affa4384c680c9d1880f123be9f62c","20e723fa3e7db46a87c4ac1de840f1250a2aada3","3f321c2d2feafbdd4a8dc493994ab26936f02f9f","9e479214eb4644ae4bae5a7531feb0e5e62a6b52","444d863866889dd3f5ad5344e04e60717c543b0a","8596ca201d12e0a5a92756107bf0cf46c6939a10","2b6988345de51e9dddaa80faf94294ae2f27ad63","5f16c488ce8746bac01a03efc722e91996902658","ff346b982854fae651581d113106bb53eaffce8d","e6dca7a28a5a8e6d9185f71ceb357a86635cb98a","e8923b52aca1b23350e4215071def5c2ce12fb2a","94d602b9544a03207b02adfe34b62aab0e0a5bd7","b96788fe33718eca02b5612c56dac62f35d976f8","a8ab0a394468720cdf28fb94792f560435497b14","c96f61e5d37f472e691e7f5c01f5e3514d9af17b","85c38be8dac530ce8277b7bd26b322c02bf2703b","225c4f9e1a42dc0b218e8cd211064d218af09c28","9e2f8b958f961660c2e05f3cd1732e8ad8f39ba0","e129f27c5103bc5cc44bcdf0a15e160d445066ff","3a3402ca2d3531ab8352c818ea1181288bd78c72","5ba66a066a184dd7410393855e945e0107439787","e06ccfee7b7f0168a332f0425c0122a96ff3c70c","0d4adc096e10a00209fea4ebd358240c08275ac3","c6da324e2ccaa762608de26f7fcb4b7dbedae224","dd641f8544c4486e1649895ef0112d6b979edb48","a6ccfa3448b28bfbb0acf5cf6ce6a24fa0a215cd","d98f61f0f4c0e1c6f96ce8c54f48072a3baf48d6","08d9c6245a1270a8c1a82618a7063e1c30451ff3","f4590740e7981c99af6a7f2cb7dd72b7b80c2ed6","14dd9528f408daa9bc2f70a213457b427997ff2f","59998e2de1b3a098fb83b9c6f07b7968926581cd","5d718ca312a0a312fe04614f9d23322ee7cd4db1","2648370f518c903df4dc8a328aef93b84ecd31fa","cac35138144464a8f6be3333fc0388e183bf777a","92809aa13b4ddbb7fb08661db35de53790728d6b"]]);  // End of retained data routes.
  const absolute = entry => new URL(entry.url, self.registration.scope).href;
  const key = entry => absolute(entry) + '?v=' + entry.sha1;
  const parts = new Map(), files = new Map();
  for (const file of [{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm","size":127585253,"sha1":"bab391a65a8887196e4e92af697711c6bb2320c0","parts":[{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0000.gzpart","size":4194304,"sha1":"eab285df6b68e65d588266999778e352ac51f46c","sha256":"ff4cd2f326672dfbb20b0d805bc00d4667af487b4a794a6765f73160e580ebb6","wireSize":1725895,"wireSha256":"66c0cfa562d3873a77b34c7f55b51ce85a5ea7dc7c31e97ad7648f44bef8f753"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0001.gzpart","size":4194304,"sha1":"4358ce4bb53deb11439cfdc73b50e96d6f4fdc5b","sha256":"f955ae99c877186920960354f37602a5667fc08a2f8d8a25c4dd5b1578d926e8","wireSize":1483965,"wireSha256":"cad1334d1c5a3599aa66f57546f24e48bdf0fcfea32a01b2c68ec724c8563052"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0002.gzpart","size":4194304,"sha1":"0638107cc29c3404188e47fcbc6210e76a18cce9","sha256":"ccc85e46ed0d050b3ff8c40d91913c63ae7df426cb9ab9ed513bf931fae56b60","wireSize":1450815,"wireSha256":"ba42c9fd543e0844cf48df7b8c35ceb23ec5be90ed70d057008797b678150993"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0003.gzpart","size":4194304,"sha1":"617f6d55c98628bbf154b18c4f64f8237ca929b6","sha256":"c8cff442f065bfeb0c7e70145ae3555af700c66a2984483a5d6f15fe1a9f8272","wireSize":1414251,"wireSha256":"4d7813e27b63488a732a1ba6ee401dcbe2f61a38585798ed99fa78104264c4b4"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0004.gzpart","size":4194304,"sha1":"15906961386349307b2491364cc1827272254b34","sha256":"731ff39d48456aefef8b1fa513a8afc516819fc8b08b2dcccc8e106a4aa266a3","wireSize":1419704,"wireSha256":"4d1761682fdd3ba3973d844025395cca718cdc6e412f868d16e726145ddfe1c6"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0005.gzpart","size":4194304,"sha1":"18fcca8b1ff72e9826a6f4018a9c19884591b9ab","sha256":"c51446a6eac543732b7e21fd837af1c0a93421ef60960df64da4363ad2b55c39","wireSize":1351617,"wireSha256":"76d4153aef6821582a5cce3c9a1be244bebc8077569bf78c8e168565df78e3a9"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0006.gzpart","size":4194304,"sha1":"cc4ae83142f46e14905cc5c00a5faf86b404a389","sha256":"1d1aa994d9f0da56ae8e559258862b0695733b66729053f00ebfeb819539a8f5","wireSize":1299255,"wireSha256":"c586e0d245acf64ae42af00ff6ad71aebb375031e3f61021c7b87e658a4271a6"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0007.gzpart","size":4194304,"sha1":"e308c0c591d05ba30c442edb8bc9ea6f8d475454","sha256":"a1e88cab6ddf51f7d6013b628f8127e169cd4bfb60d76f4471710b5356f65c73","wireSize":1333399,"wireSha256":"859db21709f642f059a10da7961025288785d99b5e793dc83a06ef7fc43b9a96"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0008.gzpart","size":4194304,"sha1":"98fab0fcb7589ecc02331aaa202094e87a8c7b9a","sha256":"f37954d5dca24a013c73928b50957b95b36e1d5b808dada2a199759f31f938a1","wireSize":1354599,"wireSha256":"3bb8f08e5c3b134f029dfecfb8ed74758523dad39ebee326d9a9c7b3ac484f41"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0009.gzpart","size":4194304,"sha1":"743b811c2f470c5a7c9d36a6331b0f0f72d5c7a5","sha256":"521047595c4c4b4acfc5ad212c15450e29e8555d3ae7fac5e5c2c172b91e67f3","wireSize":1490070,"wireSha256":"e646d1667f43b80bbabe4f2f9fdc2b569d0748b63bc86a1dec5f39793db1e940"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0010.gzpart","size":4194304,"sha1":"af381b63bb73dd18a3088d74172e4d3d12aea156","sha256":"57ea06cd768195c5699f17c415f34fc71b6e8ec4ee814b47271a0f429835e866","wireSize":1365716,"wireSha256":"71ce074b56711140d1c5f02b36957c2243993cf643a295792e7e313e5280b04c"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0011.gzpart","size":4194304,"sha1":"9f5e548649a9ea6edb6a18894b0fa920aebda944","sha256":"3989167caf0781496139bb133f33a26d46eef238ed388700ee2987df838d7be9","wireSize":1051309,"wireSha256":"883d289db5b9c8b9871b89e49eae6396e1e769ecd481256019397cf39130dc3d"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0012.gzpart","size":4194304,"sha1":"a9a0c73216a7c9264b0d6c6666ae7695e8424ef4","sha256":"f25452dcc3b735381d492c2c44adaaf362109608c3917ce32b77eb973f6b6b95","wireSize":1015312,"wireSha256":"d51b4ff5d9b008f20124392482fee0befb4a3d40aa10ba77ecf025f85e39c52c"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0013.gzpart","size":4194304,"sha1":"69b281d04960eda199c17b379f8d51643cae3425","sha256":"59e69e297291461915bb9561133d90ba898e1d9d43dd9802310a59db7bf28c33","wireSize":1232429,"wireSha256":"813a618369ecfa44d802789d81ef37e8c94e5c1232ae71b94a9e991902433f90"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0014.gzpart","size":4194304,"sha1":"137d8814cc19d8adf56fbd9e527a3831e69d220e","sha256":"a3d20aaf259e7b4e294d1f4072d5ed5f494c4918b381a50a3f74727630eb6e39","wireSize":1063746,"wireSha256":"4fba89e21c94dd1764ecd7c881e34f5e852a8eb11fe7bd70a68c78a0bc76ded5"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0015.gzpart","size":4194304,"sha1":"7f7bd162cc13811e6be12965c0f5e4f88f6535c8","sha256":"afce2cf454316246f142a3ecbf8deb8c325429a2aed0b56348700fa584440391","wireSize":1262378,"wireSha256":"722631a6cb63df7127d706ba5982c3e05a8c941254fed8fdadfbba0f5b599c4e"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0016.gzpart","size":4194304,"sha1":"a9c47b214c2794d4bd43c90cce7c96d21223182f","sha256":"99e41b88de031c8683ba6321deaf6d897868a00e4f6d37b79f7b5b7a3e265e02","wireSize":928090,"wireSha256":"078eb298f523591545b0acad39934489db99ea78b6760c9134c04c0b0aa3ab1c"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0017.gzpart","size":4194304,"sha1":"1a02f742470b24ab7c2effa4abe92b6d1d7416ea","sha256":"79016524bae80ee2a672349c394f7f14ab746885fa2dd61c436729f6baf73487","wireSize":1191408,"wireSha256":"a39feff530969b28c1ba357c8d66ce2fcd8bb5c071120a2ac9a5afb2923f458e"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0018.gzpart","size":4194304,"sha1":"a994dd8f3c70d0ee4a60deecca8ecc8d96c3adfd","sha256":"bcbebd5b249ee9b7b4e3f5caec6ca21c73e5ea1dba31623665c3bdc0daac9575","wireSize":1222206,"wireSha256":"1504cc76d42544a4432da7220bbe7bb503198367b6861df56b0b65a3a738e1bf"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0019.gzpart","size":4194304,"sha1":"385f0644b504237c3a9a724aa8e853aaf2fe92e5","sha256":"908bae3426f88e1b172fe60d45b984c8a9d09e4b4395c85a2c5fa623b9cef262","wireSize":1759238,"wireSha256":"9488bc8593a747aa7f63f390b28daf136ae6133b8eaf55231722745846db43e3"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0020.gzpart","size":4194304,"sha1":"7815d5972704d489c256d4f382453bf72aeb4dd0","sha256":"9927118d74000c3df861ec1915ccc4d3e2458b9d652ead33b22eb5ff76a8fc68","wireSize":2986232,"wireSha256":"8c6c953f3815c16b1f7c3d73e3ed6d7fc57eb41aae18246597e1e8f3ed635ecf"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0021.gzpart","size":4194304,"sha1":"32e24405f8ac06c2271af44dce3e49837e79bb71","sha256":"523856821e564f954aa92a4fd4bcf722255f9227328ff430ec0b5fa1c9c1973a","wireSize":2982396,"wireSha256":"e2c466fa258cfd154e5694bf04d9c6f0be5b690e9f1fe89857d006fe5dfb3641"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0022.gzpart","size":4194304,"sha1":"28eb1166aca65f9a4539687d40a07a1a7cc7eeaa","sha256":"fb8b7e042af50cbd62954adf0ec7bd6260b20ae8c446824069be2f1ef8fedee3","wireSize":3165967,"wireSha256":"bff63e0078602465021c5255aadd4d3bcf29a22f9142a80b688934aaa4f6792d"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0023.gzpart","size":4194304,"sha1":"7dfd2d38d554b94219b1ea8feb17e115a77e1b8a","sha256":"bf857085318151a42a34ef7c4fde4156ddb47e25748429c33cb7a7c652a58db4","wireSize":3167025,"wireSha256":"0b2e33fdbe757026ec3e7a4bb50c8e853867b6e495966311440d696eee9c6da5"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0024.gzpart","size":4194304,"sha1":"0e85a1b560a5d16339b88fb5f01b6d69c4946903","sha256":"484ac51ce58b5f880b8482c7ae5ea9cbb15448ccbdbc60411dd1401dd7a12ade","wireSize":3157472,"wireSha256":"384126c76093162425ee3e9cc3f89e6a37f107fa236cab0ab4775e5259dc4a19"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0025.gzpart","size":4194304,"sha1":"fee131c7c38c322f9fdd3f4ecc646d07917453a1","sha256":"a2a278533cdeab494fa7f78a6f26c7a86eb16d92fa0877c8d5872f3554f666ad","wireSize":1876247,"wireSha256":"78a9b5a6c46db21af1b9b466eacdbc8927f5d0c85820575040335a2b64974bcb"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0026.gzpart","size":4194304,"sha1":"8c6c53743f71e2bc75ab2472a354cc2e6b405730","sha256":"030c935a4acbbe6f7a4adb6d31e14ec17267981784db99831ecf8d9c8040c578","wireSize":702358,"wireSha256":"b6998f686ad6fd7be15982c9915e006d04e16b7c842a97f40ccaa9eef2e25c16"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0027.gzpart","size":4194304,"sha1":"3e0f823deacb9846c5532a12706d8c316667a873","sha256":"4d373a1ae19befc97ac5214e6f5252a2d11f4e85eb7c0dcb1c46ce55ff534848","wireSize":668107,"wireSha256":"89608a3aae237bb3f86b05a83b6b68b60a6ba7abd0b91b6b41b63550b26befa5"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0028.gzpart","size":4194304,"sha1":"b087607aff8f7ad244bf8e5923e9e78e47d8018d","sha256":"35b916c48042ca58eb0c87ca4f569ce293efae0e86b984901b718071c728bc38","wireSize":1119583,"wireSha256":"25f8499daa8b2309f9c2def38f71b3c17324da892ea807ed22b01f8f4fd2e47d"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0029.gzpart","size":4194304,"sha1":"3d3166c5ab7d2d9d6f9e7621ec8315a78ef66f55","sha256":"8851d149415f8a4bf79180b5d9158582e1b88de0de9b16db43d5bc8a4cc909aa","wireSize":1801750,"wireSha256":"25906b56db28a14d029512d7b257396bdaa74e117c07db1e47d91a62b455c1a9"},{"url":"BiteOfLegend/Binaries/Wasm/BiteOfLegend-Wasm-Shipping.wasm.part0030.gzpart","size":1756133,"sha1":"eb7a316c51168b7d727e8c8ecdc0ab5e70ef5b9e","sha256":"322f7a5cc7f96434e1aee2781bd5c2a4a7f5cb48726905b17689e7ff2ffac5f7","wireSize":382204,"wireSha256":"e8a9a7c12d27e888df2578c80ac5cf9da9550fee539a15cb8b457eb74b9c80d5"}]},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.pak","size":66546275,"sha1":"25da3e34994d2a9c577baf0f240ac7f43f7542b7","parts":[{"url":"pak-parts/84df53c893f00cc0d0b2463193fee87ca33963a5d6a85b0b9e0f64b7d247bc5e.pak.part0000.gzpart","size":4194304,"sha1":"08d9c6245a1270a8c1a82618a7063e1c30451ff3","sha256":"84df53c893f00cc0d0b2463193fee87ca33963a5d6a85b0b9e0f64b7d247bc5e","wireSize":4193698,"wireSha256":"d3f7fad8ccf49bb9de8986c4dce65f44326325d00c59ea3d3db638db32d74b65"},{"url":"pak-parts/6e9f7eae5fd7fa7e634ade15771637654f8bfda4cfc61a885ed2be03540e3442.pak.part0001.gzpart","size":4194304,"sha1":"d98f61f0f4c0e1c6f96ce8c54f48072a3baf48d6","sha256":"6e9f7eae5fd7fa7e634ade15771637654f8bfda4cfc61a885ed2be03540e3442","wireSize":4194660,"wireSha256":"760acdc9e363344b140d59eeb014f1574115999ee54da1bee6b8be86b6200468"},{"url":"pak-parts/9e951116700028820fc670a6e5586edb99ddb194844ee732b08a6980434d93db.pak.part0002.gzpart","size":4194304,"sha1":"59998e2de1b3a098fb83b9c6f07b7968926581cd","sha256":"9e951116700028820fc670a6e5586edb99ddb194844ee732b08a6980434d93db","wireSize":4194682,"wireSha256":"7d104b3cd521cd6c7826c5b410e114e87a5cf5f464917f3a651ee9ef6bcbb311"},{"url":"pak-parts/850f8f9dd4e7f34a6e2acd12d6d4af3cfb7db0717ed734b7104891bc82db5ad2.pak.part0003.gzpart","size":4194304,"sha1":"f4590740e7981c99af6a7f2cb7dd72b7b80c2ed6","sha256":"850f8f9dd4e7f34a6e2acd12d6d4af3cfb7db0717ed734b7104891bc82db5ad2","wireSize":4194798,"wireSha256":"85b38f492f8513c6a7af2c01e029020a08eab32fe5b7b33f00335ecb2ebb1034"},{"url":"pak-parts/14b36ee80c2b022d66c17b365da480496805309ad903fb548e3e6fe1020160cd.pak.part0004.gzpart","size":4194304,"sha1":"0d4adc096e10a00209fea4ebd358240c08275ac3","sha256":"14b36ee80c2b022d66c17b365da480496805309ad903fb548e3e6fe1020160cd","wireSize":4194403,"wireSha256":"4eda50bdab65aae75022dd91123a09e9d6c3da6c95360a88b3a70b458ff95b06"},{"url":"pak-parts/36170719a1184fa1e51782bbffec3d6ecb5bdc927e6b534669c9048f7f877caa.pak.part0005.gzpart","size":4194304,"sha1":"dd641f8544c4486e1649895ef0112d6b979edb48","sha256":"36170719a1184fa1e51782bbffec3d6ecb5bdc927e6b534669c9048f7f877caa","wireSize":4194457,"wireSha256":"df2d4e4426262974cedec7ba717118b62d04be2dbc94a4e8fb6dde1aedde8ab7"},{"url":"pak-parts/11381bd00f81b8a8f278b8a99444b7cb5d66dffa3db15c3840cf2c02db90bc3a.pak.part0006.gzpart","size":4194304,"sha1":"e06ccfee7b7f0168a332f0425c0122a96ff3c70c","sha256":"11381bd00f81b8a8f278b8a99444b7cb5d66dffa3db15c3840cf2c02db90bc3a","wireSize":4194510,"wireSha256":"0494890fb7c1486adc391af07290783d753fb0b7640512d7171d0cbd27a61d33"},{"url":"pak-parts/8a84e21324a919c0146080c70b24d8e33150e796ece53f396491744265f2501e.pak.part0007.gzpart","size":4194304,"sha1":"14dd9528f408daa9bc2f70a213457b427997ff2f","sha256":"8a84e21324a919c0146080c70b24d8e33150e796ece53f396491744265f2501e","wireSize":4194235,"wireSha256":"ceca061ffc1b67e42ab5366d5d41523c27ed84fc562a2c8b80a915bc936b1643"},{"url":"pak-parts/2619e46dd0e692c26d0714c40394ecb1d7511829f3f100d79cef354799b9d497.pak.part0008.gzpart","size":4194304,"sha1":"c6da324e2ccaa762608de26f7fcb4b7dbedae224","sha256":"2619e46dd0e692c26d0714c40394ecb1d7511829f3f100d79cef354799b9d497","wireSize":4194168,"wireSha256":"1b2caf6d24d3f598397270f1394b44322624c866e83b2df235fa2ee9b01707b0"},{"url":"pak-parts/b6cbe16724cf8a01c7a50d1ba8dce620cf44ea8b8c4614d8786ce58f06fa49c7.pak.part0009.gzpart","size":4194304,"sha1":"2648370f518c903df4dc8a328aef93b84ecd31fa","sha256":"b6cbe16724cf8a01c7a50d1ba8dce620cf44ea8b8c4614d8786ce58f06fa49c7","wireSize":4194542,"wireSha256":"f963967a2efcbcf4048d38c88f9d82918477fc32746205ff21afe96520de3ba9"},{"url":"pak-parts/a6c6cbcaf8214a7e8afac3600bf9b4a129ede0a5a184559e2bd3aed6d2ba8034.pak.part0010.gzpart","size":4194304,"sha1":"5d718ca312a0a312fe04614f9d23322ee7cd4db1","sha256":"a6c6cbcaf8214a7e8afac3600bf9b4a129ede0a5a184559e2bd3aed6d2ba8034","wireSize":4194478,"wireSha256":"283af8be4730124c5df6d5834bf2bd874ba9084576faf8e81d818d9879913949"},{"url":"pak-parts/44a35adcf14898d9de8d80c08c1a3ea794c4b80d348c29c0feb921a1402972e3.pak.part0011.gzpart","size":4194304,"sha1":"a6ccfa3448b28bfbb0acf5cf6ce6a24fa0a215cd","sha256":"44a35adcf14898d9de8d80c08c1a3ea794c4b80d348c29c0feb921a1402972e3","wireSize":4194799,"wireSha256":"e167d9bf5c0ca59ece14cb0888ac97d8f6431c2636f53c1ed10dac2abf432867"},{"url":"pak-parts/d26c5a5a46ddc1d456169e3a9804097c2cf3ee5cddb2a77718759808e639ae90.pak.part0012.gzpart","size":4194304,"sha1":"cac35138144464a8f6be3333fc0388e183bf777a","sha256":"d26c5a5a46ddc1d456169e3a9804097c2cf3ee5cddb2a77718759808e639ae90","wireSize":4194744,"wireSha256":"ae661dd50d12655b6ffd317b48700058c9017493a10d024f774d1f100311ca72"},{"url":"pak-parts/085f9dedc05ef7b4ab19f2acfe9e9fa18da587b74a2efc422edce782b22d732d.pak.part0013.gzpart","size":4194304,"sha1":"5ba66a066a184dd7410393855e945e0107439787","sha256":"085f9dedc05ef7b4ab19f2acfe9e9fa18da587b74a2efc422edce782b22d732d","wireSize":4188132,"wireSha256":"2f733f51708723990c16fe1a3cca3a5e1aab2bde5cf1da0221955c8c7212b05e"},{"url":"pak-parts/f03bdd56249ac88b4641cded4160bc8a87361bf053d6e0b6a51d9ab2f7fd86ea.pak.part0014.gzpart","size":4194304,"sha1":"92809aa13b4ddbb7fb08661db35de53790728d6b","sha256":"f03bdd56249ac88b4641cded4160bc8a87361bf053d6e0b6a51d9ab2f7fd86ea","wireSize":4023573,"wireSha256":"8d54fea301ab7366406bc322880702ed23ce39cf4961639f1c843dac1587d993"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.pak.part0015.gzpart","size":3631715,"sha1":"aa97a5a365db3ddc88ae2cc3ef14e449e27ea267","sha256":"fa12f78f1293bece9007a07788b50cfd1c0c24db21cc671d9b97482cd1dd1148","wireSize":3189330,"wireSha256":"bb4013eb5a2507bed53c39cac40b4345641e9853e3cd809944ed7e8ecd0b9ad0"}]},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas","size":87331776,"sha1":"1c31c251b9f11ed93e49db9e8d431212a355ee32","parts":[{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0000.gzpart","size":4194304,"sha1":"f4d34a38b2e4589403f1aa209420d1f0e9e09582","sha256":"706bc3250267880d6f5083af9996ad5c373c35a88769ed68ee19d969229bfb30","wireSize":3935802,"wireSha256":"b76c7409b5a70bd4495f53bbcbf5051be91a1118dd85d03fd7643584c14ad541"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0001.gzpart","size":4194304,"sha1":"7fe040f89b2be74418222081d2a3efd5f897db6d","sha256":"163ad337fd27eb04cc664209d095cbe809960a804b679c0a726882b4a6db42ad","wireSize":4120365,"wireSha256":"6201f0f084ac48d75f04e96a8b115f33c08435976122e699c7106f77c421f227"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0002.gzpart","size":4194304,"sha1":"4e62f8dd4a82331b520c87979df9bcd5de974695","sha256":"8b44ccba517317fb615d57d033500791f640d597bdcc1e0349065925b7a511e6","wireSize":4144310,"wireSha256":"d6cfa5e3b4e1d6cf3d5d8ae94cb2bc3aea60a761da2416bcc82a0c2f3629bbeb"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0003.gzpart","size":4194304,"sha1":"6214b5d07639ec379df01b567e21fd5bbe545921","sha256":"c611136c9a5277a8d503849cdf6f6e391671dd000d83e2ae808d99a23824f922","wireSize":4113468,"wireSha256":"ef0b5b6ab44fde927c28136cd61e298d7020d1f851d81f7700467b810351845f"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0004.gzpart","size":4194304,"sha1":"0219a20b59e4916d82e34a279cc2795afe928758","sha256":"3ca1f1e39269c976e8f3cd5c0438038838b976b60f908b022cfd82a1a159800a","wireSize":4165746,"wireSha256":"9f88eaf30895a63a0499d59876e0d55a451a7b0806ee996ade9e7433170fd9f6"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0005.gzpart","size":4194304,"sha1":"6ab41b353f6ae8b7c05acf2ee67e8ce122eb9522","sha256":"400ead799edc8b3a915e83f4a3526c11437b1fd5089c09045fcc6872acb5e4db","wireSize":4176697,"wireSha256":"616d3fd407de74ca6a46d3213862930acd4d07842ca470fc067927f93c60ae3d"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0006.gzpart","size":4194304,"sha1":"b13c18fd21447d5fb3d4f1bfe80abb9659cd0056","sha256":"7810256472c441d746a5297014804186e9c77d9485c8d03c5b1f20cda6a63e68","wireSize":4148791,"wireSha256":"49d873515b4d54343beab8327cb4948d4566d0d5d26ebb3de4cc46baeb66f6b5"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0007.gzpart","size":4194304,"sha1":"e9553b9aedf6396f6972861fb9a1fa046ec4e423","sha256":"1f40986d715c5c3fab791263a10bd833f6a6db7c0156df8734d4371973deb858","wireSize":4071202,"wireSha256":"68439d569f454842e622e42c5c1187f4035cd899d764b0136ded356197dbe1c0"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0008.gzpart","size":4194304,"sha1":"f884786878681a558ad27f60b89894fe41d6a93b","sha256":"b1028fa978c15aa70ccd381376063c9e597175f7a15730f7e71549c92cac348f","wireSize":4167125,"wireSha256":"4883fbe769b6ece5af82c69d19645d052c48345b367b3f21b798bd677b934084"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0009.gzpart","size":4194304,"sha1":"421c1cb3c3e11d286ffee045da20a937bdbcfb7f","sha256":"da532f3e9d55eb02a20762a794b4ca205c4a23f7239e073fad9d91a759740db2","wireSize":4115461,"wireSha256":"f61f078567dde88a258c85ce154e4d6d22fa2ac9a4ba0cfca9fcfb719eab0620"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0010.gzpart","size":4194304,"sha1":"961f90ff2fade2a6658086ea716b9b9934676566","sha256":"0090ea5533969fa80e3b5897644d0278b5faa74ca8e964679e08b7cc86a905dc","wireSize":4107556,"wireSha256":"0adfba92b37f9ffa052b0e9852cc99d53cee7cac192b9aa322f7439e9e459e65"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0011.gzpart","size":4194304,"sha1":"50b7b3f5b6b2d5ef0f7bee46e452e92240b1e847","sha256":"838ab54f6ac638656ec2afb636a5871e32ea4359e7e4080e0aae1f7cfeaef268","wireSize":4106634,"wireSha256":"34783d1376dae2c28f9f7ca2ac6a7af86ff98e963868bfe4b83ca0512750bfd6"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0012.gzpart","size":4194304,"sha1":"87d8d2f31dd247fac6e4a11d66dd0516784f7dd0","sha256":"6e668c08027a4f4dfa9c5521694c98e9d193b71ebad35c790ede5871763d2785","wireSize":4153741,"wireSha256":"bfb95b3961ed43b5f388b2c3149e75e462aefce0f0f025567ffb9cc53069c0d3"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0013.gzpart","size":4194304,"sha1":"be8272b5b3053a35366ff38329ba6dcd7df12b02","sha256":"ba7c23b84cbb9636ce164ee0f12662afc16b2e7d03cf836bdd07202832b26000","wireSize":4179191,"wireSha256":"dac087bf2fc344894fa815686b314df7e045ebc33931bb4554d4c0f39b653d0a"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0014.gzpart","size":4194304,"sha1":"7c485b91447ba0804e0714f6329ce31e5e944141","sha256":"d33d673bc5c457945ae97c1f580c860ef2ceee7c75ded3a070966d65fabadfd7","wireSize":4193203,"wireSha256":"92b4352c634d157c3c397d19ed6ba2507ce53ef0077706b8608050db422444cc"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0015.gzpart","size":4194304,"sha1":"3c72db7ea6d49fd143fc14b879c1eb7b92313aca","sha256":"823472e6a473764cf638d6a61ac307f81b69d231f5ee2dad9b0c23c8eaa8ae55","wireSize":4189057,"wireSha256":"b70c1c4866f1dd68fd4f176bf662eb58db0752723256e8c43bcc284f9e342e99"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0016.gzpart","size":4194304,"sha1":"3b4924144ff39fb8ce56bad4524569c9ca54a34d","sha256":"108ba53f156b56734b061c00f4e46e35aa01f23040757682fd8c1742c586ebc9","wireSize":4179594,"wireSha256":"4f70bffc42013d24cf1674adb98f95f51dd1feb89595f9bb9b1fb15a988ce41e"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0017.gzpart","size":4194304,"sha1":"7fd7b336df12aaf6cf0a0bac5d52d585cf81b4b2","sha256":"cf064d51c08ec347dbfc4ee1c2bd419b9acdd853abffe77b93c755566452bbad","wireSize":4157549,"wireSha256":"18b0712ddbff00e8f2a28d138f8a71faa65e58eb9efd036a50ebaa0eb89dca71"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0018.gzpart","size":4194304,"sha1":"061e2beced3cc16cbe4f757a3c6e876ce0fb3cba","sha256":"f3d9a2f2b0df83ae1f7acbdd1f4cc529614655fc04d6eab0a6c2d39cca46b37a","wireSize":4156350,"wireSha256":"d743a63c96c78b5cf84545d1c60c79d5638068fb80200b1dc30bca852b7f2a66"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0019.gzpart","size":4194304,"sha1":"80fc8ee8f265a916e7242f64e74bf9d27164b964","sha256":"e23b04068459a2caa7baa8429dcec6b72edb780fde95c4cdfa56ff09f42ddcd4","wireSize":4169435,"wireSha256":"746a4cfd0206e7e699dc31eef64c11a14006a173bf82e36c628b54cecab7be88"},{"url":"BiteOfLegend/Content/Paks/ASTC/BiteOfLegend-Wasm_ASTC.ucas.part0020.gzpart","size":3445696,"sha1":"f787ac312a3abca28bc4b0220cd54c4e38131e38","sha256":"b82f65b7ee2692ac9e0e045422ede1dbb675355ceda26219ba5282b73eb39f45","wireSize":3393765,"wireSha256":"34b6f084f29bb61985c6fb9f2cb314fd9b6f69bf372f779e5c3c9c3e6ddfe83c"}]},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.pak","size":66546275,"sha1":"169e1e6c7349a9c952b48eedb01bfb277d9a813a","parts":[{"url":"pak-parts/84df53c893f00cc0d0b2463193fee87ca33963a5d6a85b0b9e0f64b7d247bc5e.pak.part0000.gzpart","size":4194304,"sha1":"08d9c6245a1270a8c1a82618a7063e1c30451ff3","sha256":"84df53c893f00cc0d0b2463193fee87ca33963a5d6a85b0b9e0f64b7d247bc5e","wireSize":4193698,"wireSha256":"d3f7fad8ccf49bb9de8986c4dce65f44326325d00c59ea3d3db638db32d74b65"},{"url":"pak-parts/6e9f7eae5fd7fa7e634ade15771637654f8bfda4cfc61a885ed2be03540e3442.pak.part0001.gzpart","size":4194304,"sha1":"d98f61f0f4c0e1c6f96ce8c54f48072a3baf48d6","sha256":"6e9f7eae5fd7fa7e634ade15771637654f8bfda4cfc61a885ed2be03540e3442","wireSize":4194660,"wireSha256":"760acdc9e363344b140d59eeb014f1574115999ee54da1bee6b8be86b6200468"},{"url":"pak-parts/9e951116700028820fc670a6e5586edb99ddb194844ee732b08a6980434d93db.pak.part0002.gzpart","size":4194304,"sha1":"59998e2de1b3a098fb83b9c6f07b7968926581cd","sha256":"9e951116700028820fc670a6e5586edb99ddb194844ee732b08a6980434d93db","wireSize":4194682,"wireSha256":"7d104b3cd521cd6c7826c5b410e114e87a5cf5f464917f3a651ee9ef6bcbb311"},{"url":"pak-parts/850f8f9dd4e7f34a6e2acd12d6d4af3cfb7db0717ed734b7104891bc82db5ad2.pak.part0003.gzpart","size":4194304,"sha1":"f4590740e7981c99af6a7f2cb7dd72b7b80c2ed6","sha256":"850f8f9dd4e7f34a6e2acd12d6d4af3cfb7db0717ed734b7104891bc82db5ad2","wireSize":4194798,"wireSha256":"85b38f492f8513c6a7af2c01e029020a08eab32fe5b7b33f00335ecb2ebb1034"},{"url":"pak-parts/14b36ee80c2b022d66c17b365da480496805309ad903fb548e3e6fe1020160cd.pak.part0004.gzpart","size":4194304,"sha1":"0d4adc096e10a00209fea4ebd358240c08275ac3","sha256":"14b36ee80c2b022d66c17b365da480496805309ad903fb548e3e6fe1020160cd","wireSize":4194403,"wireSha256":"4eda50bdab65aae75022dd91123a09e9d6c3da6c95360a88b3a70b458ff95b06"},{"url":"pak-parts/36170719a1184fa1e51782bbffec3d6ecb5bdc927e6b534669c9048f7f877caa.pak.part0005.gzpart","size":4194304,"sha1":"dd641f8544c4486e1649895ef0112d6b979edb48","sha256":"36170719a1184fa1e51782bbffec3d6ecb5bdc927e6b534669c9048f7f877caa","wireSize":4194457,"wireSha256":"df2d4e4426262974cedec7ba717118b62d04be2dbc94a4e8fb6dde1aedde8ab7"},{"url":"pak-parts/11381bd00f81b8a8f278b8a99444b7cb5d66dffa3db15c3840cf2c02db90bc3a.pak.part0006.gzpart","size":4194304,"sha1":"e06ccfee7b7f0168a332f0425c0122a96ff3c70c","sha256":"11381bd00f81b8a8f278b8a99444b7cb5d66dffa3db15c3840cf2c02db90bc3a","wireSize":4194510,"wireSha256":"0494890fb7c1486adc391af07290783d753fb0b7640512d7171d0cbd27a61d33"},{"url":"pak-parts/8a84e21324a919c0146080c70b24d8e33150e796ece53f396491744265f2501e.pak.part0007.gzpart","size":4194304,"sha1":"14dd9528f408daa9bc2f70a213457b427997ff2f","sha256":"8a84e21324a919c0146080c70b24d8e33150e796ece53f396491744265f2501e","wireSize":4194235,"wireSha256":"ceca061ffc1b67e42ab5366d5d41523c27ed84fc562a2c8b80a915bc936b1643"},{"url":"pak-parts/2619e46dd0e692c26d0714c40394ecb1d7511829f3f100d79cef354799b9d497.pak.part0008.gzpart","size":4194304,"sha1":"c6da324e2ccaa762608de26f7fcb4b7dbedae224","sha256":"2619e46dd0e692c26d0714c40394ecb1d7511829f3f100d79cef354799b9d497","wireSize":4194168,"wireSha256":"1b2caf6d24d3f598397270f1394b44322624c866e83b2df235fa2ee9b01707b0"},{"url":"pak-parts/b6cbe16724cf8a01c7a50d1ba8dce620cf44ea8b8c4614d8786ce58f06fa49c7.pak.part0009.gzpart","size":4194304,"sha1":"2648370f518c903df4dc8a328aef93b84ecd31fa","sha256":"b6cbe16724cf8a01c7a50d1ba8dce620cf44ea8b8c4614d8786ce58f06fa49c7","wireSize":4194542,"wireSha256":"f963967a2efcbcf4048d38c88f9d82918477fc32746205ff21afe96520de3ba9"},{"url":"pak-parts/a6c6cbcaf8214a7e8afac3600bf9b4a129ede0a5a184559e2bd3aed6d2ba8034.pak.part0010.gzpart","size":4194304,"sha1":"5d718ca312a0a312fe04614f9d23322ee7cd4db1","sha256":"a6c6cbcaf8214a7e8afac3600bf9b4a129ede0a5a184559e2bd3aed6d2ba8034","wireSize":4194478,"wireSha256":"283af8be4730124c5df6d5834bf2bd874ba9084576faf8e81d818d9879913949"},{"url":"pak-parts/44a35adcf14898d9de8d80c08c1a3ea794c4b80d348c29c0feb921a1402972e3.pak.part0011.gzpart","size":4194304,"sha1":"a6ccfa3448b28bfbb0acf5cf6ce6a24fa0a215cd","sha256":"44a35adcf14898d9de8d80c08c1a3ea794c4b80d348c29c0feb921a1402972e3","wireSize":4194799,"wireSha256":"e167d9bf5c0ca59ece14cb0888ac97d8f6431c2636f53c1ed10dac2abf432867"},{"url":"pak-parts/d26c5a5a46ddc1d456169e3a9804097c2cf3ee5cddb2a77718759808e639ae90.pak.part0012.gzpart","size":4194304,"sha1":"cac35138144464a8f6be3333fc0388e183bf777a","sha256":"d26c5a5a46ddc1d456169e3a9804097c2cf3ee5cddb2a77718759808e639ae90","wireSize":4194744,"wireSha256":"ae661dd50d12655b6ffd317b48700058c9017493a10d024f774d1f100311ca72"},{"url":"pak-parts/085f9dedc05ef7b4ab19f2acfe9e9fa18da587b74a2efc422edce782b22d732d.pak.part0013.gzpart","size":4194304,"sha1":"5ba66a066a184dd7410393855e945e0107439787","sha256":"085f9dedc05ef7b4ab19f2acfe9e9fa18da587b74a2efc422edce782b22d732d","wireSize":4188132,"wireSha256":"2f733f51708723990c16fe1a3cca3a5e1aab2bde5cf1da0221955c8c7212b05e"},{"url":"pak-parts/f03bdd56249ac88b4641cded4160bc8a87361bf053d6e0b6a51d9ab2f7fd86ea.pak.part0014.gzpart","size":4194304,"sha1":"92809aa13b4ddbb7fb08661db35de53790728d6b","sha256":"f03bdd56249ac88b4641cded4160bc8a87361bf053d6e0b6a51d9ab2f7fd86ea","wireSize":4023573,"wireSha256":"8d54fea301ab7366406bc322880702ed23ce39cf4961639f1c843dac1587d993"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.pak.part0015.gzpart","size":3631715,"sha1":"8be076d393d9ba19d9cbbee7536e4d1ea35c5e5f","sha256":"12f6db1cbe885b6d881ef063eda72e58e0730b7beac0dc6ecaa76e515bbf68f4","wireSize":3189307,"wireSha256":"a4a1d20e20509885dc106d770304ef4f3b1c29b8eecb2aae480b281f320740c5"}]},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas","size":97423792,"sha1":"4bcdfa42ce92cd9303cce11173b835c670cbbb56","parts":[{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0000.gzpart","size":4194304,"sha1":"bacf2a79dd927701e1c83ceaa733dce1bf823aee","sha256":"605b8994ab80ece4920e761d1a7f4372d54db6482403ccdac06657951e349f9c","wireSize":3982283,"wireSha256":"7ae55826df236f52340c0f916f4b2a69bbf653fef073205c97fcb825b54d5cf4"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0001.gzpart","size":4194304,"sha1":"8ba978360ca9350abddf7f761368235a5013a3bd","sha256":"c05cbebef2793ba24719dfaa46e32fb27e67af191cec3892be5ed417f11c4d1d","wireSize":4112372,"wireSha256":"b4ecf265032bfa98d7a8fe7ee965e1ce885b7e32e9ff1d14ef9294793c2fe05e"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0002.gzpart","size":4194304,"sha1":"b00c83364e4076b18130545bae3cf82e9aa10541","sha256":"3752434188befc9688f1e964a439720eaf7536ceb82af78e42b7c6d1c757f0bf","wireSize":4148856,"wireSha256":"c0f4ff9e8dbda15f9bd4978db86fac2f2d71be97167b8f1539582d7568252822"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0003.gzpart","size":4194304,"sha1":"6a79d4b0d436c89db4008bd773963560a93eea92","sha256":"d5f76da7dc67ff2d61154f3ae00a102124bef0a2a44baa0e3c8c998cc71d9537","wireSize":4112362,"wireSha256":"f68e77eecfcddb7ab800845d28b1202232dfc94e974777a5c467a31809896bb8"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0004.gzpart","size":4194304,"sha1":"08125867bef2eac4d29e40e03ace83eb09a27997","sha256":"9a1eb3a45b2b763978fe5c49e137aed76f15be2bc2bb804b15f3a6a67b4ad8f0","wireSize":4158588,"wireSha256":"c8c6ce025136b20597438cdc09bb2a9daaddc57ea73b35ef93cc1188367bd1d3"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0005.gzpart","size":4194304,"sha1":"2922d456a78f5ddb39f54a11ddb86191176f6b4e","sha256":"f9ae66f552ef82dc987c056ce74d81794d3f85be1f20237fd88cc1a81507b995","wireSize":4176118,"wireSha256":"65d47e7997ecbeb3f51c4acc919161995e1f17956dbe6d0adfab60ef2a4a59fa"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0006.gzpart","size":4194304,"sha1":"20cf8414b4affa4384c680c9d1880f123be9f62c","sha256":"5e00f0542ecc1943319699fe3c7be600ee056818e94eb554eedf6d9b0fa09c33","wireSize":4132014,"wireSha256":"0f1035e6c4b402c37856a120d730eefe7cd4ca45a5ce343d79338c22092458fd"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0007.gzpart","size":4194304,"sha1":"20e723fa3e7db46a87c4ac1de840f1250a2aada3","sha256":"598c5547f881d88555642f8ef85b15a0373af124b771c76fe2ae759b3c5afa80","wireSize":4093654,"wireSha256":"3679a15a3147d99dc1724d8c90db782a4b8875b4343f95bd71345149974dcbf9"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0008.gzpart","size":4194304,"sha1":"3f321c2d2feafbdd4a8dc493994ab26936f02f9f","sha256":"5a46eee6e29650acb3bd581d698cf61af759e33ac505099d41305ae813ea9734","wireSize":4187465,"wireSha256":"c4273c254069572ed19424530fc39ad473ffecad60538991ea3a66ead0954b14"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0009.gzpart","size":4194304,"sha1":"9e479214eb4644ae4bae5a7531feb0e5e62a6b52","sha256":"dbcfa7c58ddeae94cbcf9e6783756cf28bdf5feb68048ac80ca66e04515980c1","wireSize":4123944,"wireSha256":"53c6881822e1c5a1f8eb24e3f09684a57045dff073b903adc9d9fb0914a26f17"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0010.gzpart","size":4194304,"sha1":"444d863866889dd3f5ad5344e04e60717c543b0a","sha256":"2524054172c9d3a973d1a009f66ceacb5e643dc237cebc7f07af64fdd8cbf2ff","wireSize":4115131,"wireSha256":"fe0440e2998c4afdfc10c3fb4b899c9d18ea9e1e8b3d69196dcc464caaa41a2a"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0011.gzpart","size":4194304,"sha1":"8596ca201d12e0a5a92756107bf0cf46c6939a10","sha256":"d5f69d290ef85770356acaaf58b88ba6a625f01a14f21d5ede8eb1fa712ca16d","wireSize":4109457,"wireSha256":"ca9bc30f41d50092a495cee28a24b428052a61588ec505668ee9ac8935e80c31"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0012.gzpart","size":4194304,"sha1":"2b6988345de51e9dddaa80faf94294ae2f27ad63","sha256":"a078ea2746e7aa31d7c792975bf8afdeaf1a9917084c4d59f62315398f846948","wireSize":4193134,"wireSha256":"6ad1936d43f79344b2c3256845393b5ff7acbb9fd4cda442c7302652583ecd75"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0013.gzpart","size":4194304,"sha1":"5f16c488ce8746bac01a03efc722e91996902658","sha256":"6cab55a7c475060314f3f183369df4c87775e9698aa0931a04b1e08dfea6db68","wireSize":4194755,"wireSha256":"a7aefd74e0e01f659604fda4e2bfc688cfc2a133d69cbc9fb1c31c443c7d89a7"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0014.gzpart","size":4194304,"sha1":"ff346b982854fae651581d113106bb53eaffce8d","sha256":"1ef254bc4672965e0f3e804cede43bdcbc951a04f9373a398dd34bb4249223ba","wireSize":4195119,"wireSha256":"cc49726f5445b48824494a16709603f626c308b00c6f497b151ff44eb917ae98"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0015.gzpart","size":4194304,"sha1":"e6dca7a28a5a8e6d9185f71ceb357a86635cb98a","sha256":"bbd2f78d0e17687d01feefcc355c0d9037dab048f24abbfcc0f624d68714720f","wireSize":4195567,"wireSha256":"12a4d21bf9d92be2c95d6bfc73505b140e8d2d65d94990e39dbcfcbf04441e24"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0016.gzpart","size":4194304,"sha1":"e8923b52aca1b23350e4215071def5c2ce12fb2a","sha256":"93e3f756bd43354c0308e138761542c01c9159a14aa1e535370f4a3de08d5ce2","wireSize":4195138,"wireSha256":"b99148d9a83c14cbf6b230fc7eb7b5b692f5797de9f687cf5fcd1a894c1af36a"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0017.gzpart","size":4194304,"sha1":"94d602b9544a03207b02adfe34b62aab0e0a5bd7","sha256":"0f9c2e19c8206bf22e2dadd5b613af39f4a0c36dea88721e78ae3c47d804fd20","wireSize":4195602,"wireSha256":"164b5b9e43d3455cd15fef87b12fda07d8f0bec1f5e7e4a6e676fa40555f242b"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0018.gzpart","size":4194304,"sha1":"b96788fe33718eca02b5612c56dac62f35d976f8","sha256":"bf7b06a9a4653a3a4a73fc6f46effa41785caa092b492e408675fa18e0abee51","wireSize":4191827,"wireSha256":"5587041339bc8494a8a368060b2f194435ffb0f65764ab4163c9a60c6ca030c8"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0019.gzpart","size":4194304,"sha1":"a8ab0a394468720cdf28fb94792f560435497b14","sha256":"fc4ccf0cc923e7b5f55104a0d1c07686cfda10eaa6a3e633c70fb91f13e23e7f","wireSize":4190084,"wireSha256":"3a7f29899f482768fd94ff7f1acfa32aae77501b661192fe4caaf23d05ece974"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0020.gzpart","size":4194304,"sha1":"c96f61e5d37f472e691e7f5c01f5e3514d9af17b","sha256":"0824d18ced3f171547e83d86b86ab0bf5f3c8782b8991112bff6f89f3b5a7711","wireSize":4177301,"wireSha256":"46dbb3ae56a26ce989d3f7a8d13188e46e6894d53e9f72917a39f67e69371b20"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0021.gzpart","size":4194304,"sha1":"85c38be8dac530ce8277b7bd26b322c02bf2703b","sha256":"6f241d5cfb43d7ae16202fe40b5969f63c27b53c1a9b434321fb7ab77fea1b7f","wireSize":4184818,"wireSha256":"76c8ecd0750358b83aaed3fc93744c558174ba383c01ab43f24a2602ad33991e"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0022.gzpart","size":4194304,"sha1":"225c4f9e1a42dc0b218e8cd211064d218af09c28","sha256":"e86eb08b5f7d911dda50410f3f32af4f6dd991eb009797807ad2112468ce9f9a","wireSize":4186245,"wireSha256":"a526142f53eba0f35b26836278939cab79713ee3b1c066f8d484f28de64df3ff"},{"url":"BiteOfLegend/Content/Paks/BiteOfLegend-Wasm.ucas.part0023.gzpart","size":954800,"sha1":"9e2f8b958f961660c2e05f3cd1732e8ad8f39ba0","sha256":"fc770b294c6468ffd413dcf46a4cbe1c98e51c1a9bdef103919ffc750440aeb5","wireSize":917682,"wireSha256":"c9cd16f648664ac09910c7e38be9228ee3b2531ff56153304c862776cf221062"}]}]) {
    files.set(key(file), file);
    files.set(absolute(file), file);
    let offset = 0;
    for (const part of file.parts) {
      part.offset = offset;
      offset += part.size;
      parts.set(key(part), part);
    }
    if (offset !== file.size) throw new Error('Invalid release part list');
  }

  // Aborting fetch alone cannot unblock a stalled decoder or hash. Stop
  // waiting immediately, even if the underlying cancellation never settles.
  async function interruptible(task, signal) {
    let stop;
    const stopped = new Promise((_, reject) => {
      stop = () => reject(signal.reason);
      if (signal.aborted) stop();
      else signal.addEventListener('abort', stop);
    });
    try {
      return await Promise.race([stopped, task]);
    } finally {
      signal.removeEventListener('abort', stop);
    }
  }

  async function checked(stream, size, sha256, signal, progress) {
    const result = new Uint8Array(size);
    const reader = stream.getReader();
    let offset = 0;
    try {
      for (;;) {
        const {done, value} = await interruptible(reader.read(), signal);
        if (done) break;
        if (value.length > size - offset) throw new Error('Oversized release part');
        result.set(value, offset);
        offset += value.length;
        if (value.length) progress();
      }
    } catch (error) {
      reader.cancel(error).catch(() => {});
      throw error;
    }
    if (offset !== size) throw new Error('Truncated release part');
    const digest = new Uint8Array(await interruptible(crypto.subtle.digest('SHA-256', result), signal));
    if (Array.from(digest, x => x.toString(16).padStart(2, '0')).join('') !== sha256)
      throw new Error('Release part digest mismatch');
    return result;
  }

  // Response(BufferSource) copies the whole compressed piece. Feed views of
  // the verified wire buffer instead and let the decoder apply backpressure.
  function inflate(wire) {
    let offset = 0;
    return new ReadableStream({
      pull(controller) {
        const chunk = wire.subarray(offset, offset + 65536);
        controller.enqueue(chunk);
        offset += chunk.length;
        if (offset === wire.length) {
          controller.close();
          wire = null;
        }
      }
    }).pipeThrough(new DecompressionStream('gzip'));
  }

  function notifyFailure(part, status) {
    // A later terminal stop may need the piece number. A successful
    // fallback never sends a report just because a transfer retried.
    const m = /^(.*)\.part(\d+)\.gzpart$/.exec(part.url);
    if (!m || typeof post !== 'function') return;
    post({type:'bite-part-failed', path:m[1], part:Number(m[2])+1, status, expected:part.wireSize});
  }

  // One shared budget for cache fills and direct reads. Each transfer
  // holds both compressed and inflated data while checking the hashes.
  const ios = /iPhone|iPad|iPod/i.test(self.navigator?.userAgent || '') ||
    new URLSearchParams(self.location?.search).get('waves') === '1';
  let active = 0;
  const waiting = [];
  // An aborted reader must leave the queue immediately. A handoff removes
  // its listener synchronously so a later abort still releases the slot.
  function wait(signal, delay) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) return reject(signal.reason);
      const resume = () => {
        signal?.removeEventListener('abort', cancel);
        resolve();
      };
      const cancel = () => {
        if (delay) clearTimeout(timer);
        else waiting.splice(waiting.indexOf(resume), 1);
        reject(signal.reason);
      };
      signal?.addEventListener('abort', cancel, {once:true});
      let timer;
      if (delay) timer = setTimeout(resume, delay);
      else waiting.push(resume);
    });
  }

  async function download(part, signal) {
    // Retry only this part and let other readers run during backoff.
    for (let attempt = 0; ; attempt++) {
      if (signal?.aborted) throw signal.reason;
      if (ios) {
        if (active >= 2) await wait(signal);
        else active++;
      }
      const request = new AbortController();
      const cancel = () => request.abort(signal.reason);
      let status = 0, timer;
      // Large parts on a slow connection may take minutes. Only a pause
      // in forward progress should cost a retry.
      const progress = () => {
        clearTimeout(timer);
        timer = setTimeout(() => request.abort(new DOMException('Release part stalled', 'TimeoutError')), 30000);
      };
      try {
        if (signal?.aborted) throw signal.reason;
        signal?.addEventListener('abort', cancel);
        progress();
        const init = {cache:'no-store', redirect:'error', signal:request.signal};
        const response = await interruptible(nativeFetch(key(part), init), request.signal);
        status = response.status;
        if (status !== 200 || !response.body) {
          response.body?.cancel().catch(() => {});
          throw new Error('Release part unavailable (' + status + ')');
        }
        progress();
        const decoded = inflate(await checked(response.body, part.wireSize, part.wireSha256, request.signal, progress));
        return await checked(decoded, part.size, part.sha256, request.signal, progress);
      } catch (error) {
        if (signal?.aborted) throw signal.reason;
        if (!request.signal.aborted && error?.name === 'AbortError') throw error;
        if (attempt >= 2) {
          try { notifyFailure(part, status); } catch {}
          throw request.signal.aborted ? request.signal.reason : error;
        }
      } finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', cancel);
        if (ios) {
          const next = waiting.shift();
          if (next) next();
          else active--;
        }
      }
      await wait(signal, attempt ? 750 : 200);
    }
  }

  // With low storage UE falls back to direct byte ranges. Keep a bounded
  // window in worker memory, sharing transfers between overlapping reads.
  // The normal cache path never populates this second window.
  const recent = new Map();
  function readPart(part) {
    let result = recent.get(part);
    if (result) recent.delete(part);
    else {
      result = download(part).catch(error => {
        if (recent.get(part) === result) recent.delete(part);
        throw error;
      });
    }
    recent.set(part, result);
    if (recent.size > (ios ? 2 : 6)) recent.delete(recent.keys().next().value);
    return result;
  }

  function direct(file, range, head) {
    const n = file.size;
    const headers = new Headers({
      'Accept-Ranges': 'bytes',
      'Content-Type': file.url.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream'
    });
    let start = 0, end = n - 1;
    const match = !head && /^bytes=(\d*)-(\d*)$/i.exec(range || '');
    if (match && (match[1] || match[2])) {
      start = match[1] ? Number(match[1]) : Math.max(0, n - Number(match[2]));
      if (match[1] && match[2]) end = Math.min(end, Number(match[2]));
      if (start > end) return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + n}});
      headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + n);
    }
    headers.set('Content-Length', String(end - start + 1));
    const needed = file.parts.filter(p => p.offset <= end && p.offset + p.size > start);
    const body = head ? null : new ReadableStream({
      async pull(controller) {
        const p = needed.shift();
        const bytes = await readPart(p);
        controller.enqueue(bytes.subarray(Math.max(0, start - p.offset), end + 1 - p.offset));
        if (!needed.length) controller.close();
      }
    });
    return new Response(body, {status: headers.has('Content-Range') ? 206 : 200, headers});
  }

  self.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : input.url || input.href;
    const method = init?.method || input.method || 'GET';
    const file = files.get(url);
    if (file && (method === 'GET' || method === 'HEAD')) {
      const headers = new Headers(init?.headers || input.headers);
      return direct(file, headers.get('Range'), method === 'HEAD');
    }
    const part = parts.get(url);
    if (!part || init?.cache !== 'no-store' || method !== 'GET') return nativeFetch(input, init);
    // UE collects all response headers before reading any body. Keep the
    // transfers lazy to avoid blocking on browser connection limits.
    const stop = new AbortController();
    return new Response(new ReadableStream({
      cancel(reason) { stop.abort(reason); },
      async pull(controller) {
        const signal = init.signal ?? input.signal;
        const combined = signal ? AbortSignal.any([signal, stop.signal]) : stop.signal;
        controller.enqueue(await download(part, combined));
        controller.close();
      }
    }, {highWaterMark: 0}));
  };

  // The compiler may join the download only when every fetch uses
  // this release's verified part adapter, in order, for this exact file.
  function streamable(url, entry) {
    const file = ios && files.get(url);
    return !!file && file.size === entry.size && file.sha1 === entry.sha1 &&
      Array.isArray(entry.parts) && file.parts.length === entry.parts.length &&
      file.parts.every((p, i) => p.url === entry.parts[i].url && p.sha1 === entry.parts[i].sha1);
  }

  // Read the committed index as UE does, reusing the just-checked disk Blobs.
  // A missing or damaged index leaves UE's downloaded fallback in place.
  async function storedBlob(cache, key, pieces) {
    const response = await cache.match(key + '&parts');
    if (!response) return null;
    const index = await response.json();
    if (index.parts !== pieces.length) return null;
    const blob = new Blob(pieces);
    return index.size === blob.size ? blob : null;
  }
  // Concurrent prefetch, compile and range reads share one lookup per
  // versioned URL. UE keeps successful Blobs. Misses, failures and stale
  // entries must never outlive this lookup or block a later cache repair.
  const opening = new Map();
  function cacheRead(key, read) {
    if (!ios) return read();
    if (opening.has(key)) return opening.get(key);
    const result = read().then(hit => {
      // Older workers stored a whole Response. Consume it only once too.
      return hit instanceof Response ? hit.blob().catch(() => null) : hit;
    }).finally(() => opening.delete(key));
    opening.set(key, result);
    return result;
  }
  return {ios, streamable, storedBlob, cacheRead};
})();
// UE posts prefetch-late on the page's ready event. Unlike its automatic
// warm/timer releases, that message means the player can already interact.
// Run on the bound release, after UE's scope and stop checks, with a single
// two-transfer budget shared by all tabs controlled by this worker.
const biteCounterPrefetch = (() => {
  const queued = new Map();
  let tail = Promise.resolve();
  async function prefetch(page) {
    const link = self.navigator?.connection;
    if (link?.saveData || /^(slow-)?2g$/.test(link?.effectiveType) ||
        self.navigator?.onLine === false || killed || stoppedPages.has(page)) return;
    const map = await manifestFor(page);
    const root = new URL('BiteOfLegend/Content/CounterExtras/', self.registration.scope).href;
    const files = [...map].filter(([url, entry]) =>
      url.startsWith(root) && /^[a-z0-9_-]+\.json$/i.test(url.slice(root.length)) &&
      !entry.parts && !entry.late && !entry.tier && entry.wave === undefined &&
      entry.size > 0 && entry.size <= 2 * 1024 * 1024 && /^[a-f0-9]{40}$/.test(entry.sha1));
    if (!files.length) return;
    // Small shared image records first. A warm install needs no Blob copies.
    files.sort((a, b) => a[1].size - b[1].size);
    const index = await indexStore();
    async function next() {
      while (files.length) {
        const client = await self.clients.get(page);
        if (!client || client.visibilityState === 'hidden' || killed || stoppedPages.has(page) ||
            storageLow || storeBroken || !files.length) return;
        const [url, entry] = files.shift();
        const key = url + '?v=' + entry.sha1;
        if (index?.stored.has(key) || blobs.has(key) || pending.has(key) || failed.has(key)) continue;
        lowPriority.add(key);
        try {
          // As for a tier's start files, ask for room without marking the store
          // full, share the normal SHA-1-checked fill and wait for its writes.
          await fillIfRoom(page, url, entry);
        } finally {
          lowPriority.delete(key);
        }
      }
    }
    // Wait for both lanes even on failure so a second tab never starts a
    // third optional transfer. Ordinary on-demand reads remain independent.
    await Promise.allSettled(link?.effectiveType === '3g' ? [next()] : [next(), next()]);
  }
  return page => {
    if (!queued.has(page)) {
      tail = tail.then(() => prefetch(page)).catch(() => {}).finally(() => queued.delete(page));
      queued.set(page, tail);
    }
    return queued.get(page);
  };
})();
// The game's data cache. Serves the game's binaries and the files of
// wasm-manifest.json from Cache Storage, keyed by each file's sha1, and answers the fetch backend's range reads from the
// cached copy. A file not yet cached is fetched whole once (Brotli at transport where the host has it) and its reads wait
// for that copy. A second visit fetches only the page, the manifests and this script.
// wasm-cache.json (UAT, WasmPlatform.Automation.cs) lists the files: {url, size, sha1, br}.
// one cache per page scope (two games on one origin no longer prune each other's files); v1 was one name for
// the whole origin and is removed when this worker activates
const SW_VERSION = 2;
const CACHE = 'ue-data-v2:' + new URL(self.registration.scope).pathname;
const OLD_CACHES = ['ue-data-v1'];
// wasm-cache.json replaced by {"sw": "off"} on the host turns the worker off for every visitor: it deletes this scope's
// cache, unregisters, and the page loads uncached (the kill switch for a broken worker)
let killed = false;
// Storage: a fill that would not fit the origin's quota is not started; the file is read from the network (the page tells
// the player once, 'storage-low')
let storageLow = false;
let manifestPromise = null;
// the fetch handler opened this scope's cache for every request (325 CacheStorage::Open
// round trips to the browser on a warm Lyra visit, one per engine read); the handle is kept for the worker's life
let cacheHandle = null;
// Every open of this scope's cache goes through openStore: once the data cache is off (killed: the kill switch, or the page's
// 'off' message) an open would make the cache again after its delete (caches.open creates the name), so it fails instead, as
// an open that Cache Storage refuses does. A job this worker queued before (a store, the prune, the HTTP cache copy check 5 s
// after a visit's ready, the index read of a message) then ends without the cache (UE-412033)
// The off state lives in this worker's memory only, and a worker the browser stops and starts again (while a page it still
// controls posts or reads after its unregister) begins with killed false: every open first waits for this life's first read
// of wasm-cache.json (listChecked, manifest()), which turns the worker off again when the host still says {"sw": "off"}
let listChecked = null;
const LIST_CHECK_MS = 2000;
async function openStore() {
  if (!killed && !listChecked) manifest();
  if (!killed) await listChecked;
  if (killed) throw new Error('the data cache is off (wasm-cache.json {"sw": "off"})');
  return caches.open(CACHE);
}
const openCache = () => cacheHandle || (cacheHandle = openStore().catch((e) => { cacheHandle = null; throw e; }));
const pending = new Map();  // url -> promise of the cached Response
const writes = new Map();   // url?v=sha1 -> its whole-file load's cache writes, settled (fill), until they end
const errors = [];
const blobs = new Map();
// (the game's first pakchunk0.ucas read, bytes 0-1 MiB, waited 967 ms for the whole 49.7 MB download, and the
// engine's init with it): a file still downloading -> what has arrived ({parts, loaded, done, wake}), so a range read is answered
// as soon as its own bytes are in
const arriving = new Map();
const starting = new Map();  // url?v=sha1 -> a promise of its arriving entry, or null once there is none (cached, failed)    // url?v=sha1 -> the cached file's Blob (disk-backed; slices are cheap)

// UE-411931: a page that stops on a card the game cannot get past here (the browser, GPU, device or site stops; wasm-loader.js
// stopLoads) posts {type: 'stop', why}. Its own loads stopped, but a whole-file load this worker ran for it went on: the .wasm
// finished, the containers started about 14 s after the card and 259 MB were stored. The stop is that page's only: the whole-file
// loads (and their staged pieces) that no other page asked for are aborted, their queued cache writes are dropped, and from then
// on that page's prefetch messages and timers start nothing, its reads start no load and store nothing (they are answered from
// what is cached or loading, else from the network, a code file checked as one this worker cannot store: uncachedCode; a read under
// way when the page stopped, which the page aborted, downloads nothing more, and a stop aborts such a check, UE-414784), and its
// module copy into the HTTP cache is aborted. Other pages' loads, reads and writes go on; what an aborted load stored is left to
// the next visit (an index entry is written last, so a partial file is never read, and its pieces are reused or pruned)
const stoppedPages = new Set();   // window client ids
// (only a window counts as a page: one that is bound, or has posted this worker a message (its 'bind' is posted before its reads, and
// is recorded before bind() has stored it); a Worker's requests are '', a client that never stops, since this worker cannot be sure
// which page a Worker belongs to)
const windowIds = new Set();   // window client ids that posted a message
const pageOf = (clientId) => (clientId && (bound.has(clientId) || windowIds.has(clientId) || stoppedPages.has(clientId)) ? clientId : '');
// url?v=sha1 -> {abort, pages, settled}: a whole-file load's (or its staged pieces') AbortController, the pages that asked for it
// ('' for a client this worker cannot tie to a page, which never stops), and a promise of the end of the load, its cache writes
// and its deletions. A stop aborts a load once every page in it has stopped; it stays here, aborted (so a fetch it makes later is
// aborted too), until it has settled, and a new load of the file waits for that (fill)
const loads = new Map();
function interest(key, page) {
  let load = loads.get(key);
  if (!load) loads.set(key, load = { abort: typeof AbortController === 'function' ? new AbortController() : null, pages: new Set(), settled: null });
  if (!loadAborted(load)) load.pages.add(page || '');
  return load;
}
const loadAborted = (load) => !!(load && load.abort && load.abort.signal.aborted);
// a load's fetch options, with its stop signal
const signalled = (key, init) => { const load = loads.get(key); return load && load.abort ? { ...init, signal: load.abort.signal } : init; };
const pageAborts = new Map();   // page -> the AbortController of its module copy into the HTTP cache (fillHttpCache)
// (the order of the pages' stops and of the reads' arrivals: a read whose page stopped before it came in is one the page made
// after its stop, whatever step resolves the read's page)
let eventSeq = 0;
const stoppedSeq = new Map();   // window client id -> eventSeq at its stop
function stopLoads(page, why) {
  if (!page) return;
  stoppedPages.add(page);
  if (!stoppedSeq.has(page)) stoppedSeq.set(page, ++eventSeq);
  if (pageAborts.has(page)) pageAborts.get(page).abort();
  const aborted = [];
  for (const [key, load] of [...loads]) {
    if (loadAborted(load) || ![...load.pages].every((id) => stoppedPages.has(id))) continue;
    if (load.abort) load.abort.abort();
    for (const piece of [...tails.keys()]) if (piece.startsWith(key + '#')) tails.delete(piece);
    if (!load.settled) loads.delete(key);   // (staged pieces only: no load to settle)
    if (pending.has(key)) aborted.push(key.split('?')[0].split('/').pop());
  }
  // (UE-414784: and a code file's check outside a load (uncachedCode) that this page waits for, once only stopped pages do)
  for (const [key, check] of [...uncachedLoads]) {
    if (loadAborted(check) || !check.pages.has(page) || ![...check.pages].every((id) => stoppedPages.has(id))) continue;
    if (check.abort) check.abort.abort();
    aborted.push(key.split('?')[0].split('/').pop());
  }
  post({ type: 'log', text: `SW STOP ${why || 'page'}: ${aborted.length} load(s) of this page aborted${aborted.length ? ' (' + aborted.join(', ') + ')' : ''}; it starts no load and stores nothing from now on` });
}
// a page's load: none for a page that stopped
const fillFor = (page, url, entry) => fill(url, entry, page);
self.addEventListener('install', () => self.skipWaiting());
// the page asks for every game file at once, before the engine asks for any of them, so the
// downloads overlap the wasm compile and the engine's start (the wasm and script first, then the containers)
// containers of later pak chunks (pakchunk1 and up: audio, unused attachments) are not needed before
// the level, so they stay out of the start-up prefetch; until the page says the level is up ('prefetch-late', at
// LOADING_READY), the engine's reads of them go to the network as plain ranges instead of waiting for the whole file
// only the later chunks' .ucas waits; their .pak and .utoc (a few KB) load with the start-up data, so the
// engine's mount of late/ (after pakchunk0's, whose .ucas it waits for) reads them from the cache instead of the network
// The optional containers (pakchunk<N>optional: for example textures' top mips) are late too, and so is the late text pak:
// BaseWasmPakFileRules.ini [WasmLateText] puts the text and fonts a first visit does not read there (Lyra: 64 MB of Brotli).
// UAT tags each of these "late": true in wasm-cache.json (WasmPlatform.Automation.cs IsLate); the page never matches chunk
// numbers. A tier's container is late only where it is a cold shader container's code (isTierContainer)
const isLate = (entry) => !!(entry && entry.late);
// A tier's shader container (BaseWasmPakFileRules.ini [WasmForwardTierContainer], [WasmDeferredTierContainer]: each mobile tier's
// shader libraries in a container of their own, so the first chunk's container carries neither tier's): UAT stages it below
// Content/TierPaks/<tier>/Paks/ (or a texture set's folder below that), outside the boot-time pak scan, and tags its .ucas, .utoc and
// .pak "tier": "forward" or "deferred" (WasmPlatform.Automation.cs TierOf). The engine mounts only the running tier's container,
// once its WebGPU RHI has made the final tier decision (WebGPUDevice.cpp), so no start reads another tier's container. None of
// them is shared start-up data: the page's pick loads its own tier's container whole (prefetchTier, tierStartFiles); a read of
// another tier's container (the RHI fell back from the pick) starts that file's one whole-file load
// A tier's cold shader container (Content/TierPaks/<tier>/Cold/Paks, tagged "cold"; BaseWasmPakFileRules.ini [WasmForwardTierCold],
// [WasmDeferredTierCold]) is one of these too, the one tier container that is late: its .pak and .utoc load at the pick with the
// tier's container (the RHI mounts both), its code (.ucas, "late") only after this page's late release (prefetchLate), and nothing
// reads it ahead (tierStartFiles skips late files)
const isTierContainer = (url, entry) => !!(entry && entry.tier) && /\/Content\/TierPaks\//.test(url);
// The tier each page picked, by its bound file list (manifestFor: one map per page), for the warm release that waits for that
// tier's start files and for the tier-tagged late files of a ready release whose message names no known tier (a page from before
// 'prefetch-late' carried one; a worker restarted since the pick has lost this). A fallback's re-post (wasm-loader.js, the
// RHI's 'ue-webgpu-tier' event) replaces the pick, so at ready this is the tier the RHI runs. Per page, not per worker: one worker serves every open page and its I/O workers, and another page of the
// site may have picked another tier
const tierPicked = new WeakMap();
// The tiers whose late files a page's late release has loaded (prefetchLate at ready, or a pick or re-post after it: prefetchTier)
const lateTiers = new WeakMap();
const lateTiersLoaded = (map) => { if (!lateTiers.has(map)) lateTiers.set(map, new Set()); return lateTiers.get(map); };
// The bound file lists (pages) whose late release happened: the page's 'prefetch-late', its warm release or the worker's 20 s
// timer for it. Per page: one worker serves every page and reload of the site until it stops, and a later page's start must not
// load its late files because an earlier page was released. lateReleased only says whether any page was (the /__sw report)
const released = new WeakSet();
// The bound file lists whose page sent its ready release ('prefetch-late'): the RHI has decided its tier by then
const readyReleased = new WeakSet();
let lateReleased = false;
// Whether a request's page was released, for its reads: only a bound page's own list counts. A client with no binding gets the
// newest list (manifestFor), one map shared by every unbound client, so its release would say nothing about this client's page
const releasedPage = (map) => released.has(map) && [...bound.values()].some((b) => b.map === map);
// A page's late files: the untagged ones and its tier's (another tier's late file, such as its cold shader code, is never this
// page's); with no tier, the untagged ones
const pageLate = (map, tier) => [...map.entries()].filter(([, entry]) => isLate(entry) && (!entry.tier || entry.tier === tier));
// ISEC-11867: a message counts only from a client inside this worker's scope. Any page of the origin can reach this worker
// (navigator.serviceWorker.getRegistration(<this folder>)) and post to it; one outside the scope must not bind a file list, release
// or stop loads, or turn the cache off for the game running here. A browser gives every client message its source's URL
const inScope = (source) => !!source && typeof source.url === 'string' && source.url.startsWith(self.registration.scope);
self.addEventListener('message', (event) => {
  if (!inScope(event.source)) return;
  // the page's kill switch ({"sw": "off"}): handled before anything here opens the cache
  // only from a page of this worker's own folder: a parent folder's worker that controls a page further down keeps its own cache
  if (event.data && event.data.type === 'off') {
    if (new URL('.', event.source.url).href === self.registration.scope) event.waitUntil(turnOff());
    return;
  }
  // (after that, a stop still ends the loads a page started before; nothing else loads or stores)
  if (killed) { if (event.data && event.data.type === 'stop') stopLoads(event.source && event.source.id, String(event.data.why || '')); return; }
  indexStore();   // before the first fill queues a write
  const from = event.source && event.source.id;
  if (from && event.source.type === 'window') windowIds.add(from);   // (pageOf)
  // a page this worker did not see navigate (a hard reload it then claimed) binds before it reads: the same retry as a navigation
  if (event.data && event.data.type === 'bind') retryBroken();
  if (event.data && event.data.type === 'bind' && from) event.waitUntil(bind(from, event.data.files));
  if (event.data && event.data.type === 'bind') event.waitUntil(deleteOldCaches());
  // a page that stopped on a card the game cannot get past here (wasm-loader.js stopLoads): its loads end now (stopLoads)
  if (event.data && event.data.type === 'stop') stopLoads(from, String(event.data.why || ''));
  if (event.data && event.data.type === 'prefetch') event.waitUntil(prefetch(from));
  // a page's mismatch listener is up: every mismatch so far, whether or not this page was told (it may have had no listener)
  if (event.data && event.data.type === 'mismatches' && from) {
    event.waitUntil(self.clients.matchAll({ type: 'window' }).then((clients) => {
      const client = clients.find((c) => c.id === from);
      if (client) for (const [key, message] of mismatches) { told.add(from + ' ' + key); client.postMessage(message); }
    }).catch(() => {}));
  }
  // the ready release names the tier the page's game runs (wasm-loader.js postLate: the RHI's, else the pick)
  if (event.data && event.data.type === 'prefetch-late') event.waitUntil(prefetchLate(from, 'page', event.data.tier));
  if (event.data && event.data.type === 'prefetch-late' && from && event.source.type === 'window' && isGamePage(event.source.url)) event.waitUntil(biteCounterPrefetch(from));
  if (event.data && event.data.type === 'prefetch-tier') event.waitUntil(prefetchTier(from, event.data.tier));
  // the page's WebAssembly.Module exists: the module's downloaded chunks that page read are detached (moduleCompiled)
  if (event.data && event.data.type === 'module-compiled' && typeof event.data.url === 'string') moduleCompiled(event.data.url, from);
  // a page's priming load: its pre-baked file (index.html ue-prime-file) loads with the start-up files
  if (event.data && event.data.type === 'prefetch-file' && typeof event.data.url === 'string') event.waitUntil(prefetchFile(from, event.data.url));
  // A hard reload (Ctrl+F5, Ctrl+Shift+R) loads the page without this worker, and its every request (the game's ~280 MB
  // of Lyra) went to the network with the files already in Cache Storage. The page asks the active worker to take it over:
  // clients.claim() controls an uncontrolled page in scope, and the files are still checked against wasm-cache.json's sha1s,
  // which the page and this worker fetch with no-cache, so a hard reload still picks up a new build. ?sw=0 bypasses the cache
  if (event.data && event.data.type === 'claim') event.waitUntil(claimUnlessBypassed(event.source));
});
// clients.claim() takes every uncontrolled page in scope, not only the one that asked: with a ?sw=0 page open it would end
// that page's bypass, so then nothing is claimed and the asking page loads uncached (as a hard reload did before).
// matchAll() returns the whole origin's pages, so only those in this worker's scope count (another stage's ?sw=0 page doesn't)
async function claimUnlessBypassed(source) {
  let pages = [];
  try { pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }); } catch (e) { pages = []; }
  const scope = self.registration.scope;
  const bypassed = (page) => {
    try { return page.url.startsWith(scope) && new URL(page.url).searchParams.get('sw') === '0'; } catch (e) { return false; }
  };
  if (pages.some(bypassed)) {
    if (source) source.postMessage({ type: 'log', text: 'SW CLAIM skipped: a ?sw=0 page is open in this scope' });
    return;
  }
  await self.clients.claim();
}
// (each loose library fetched twice, about 6.3 MB more on a first visit):
// a tier's own files (tagged "tier" in wasm-cache.json: its shader container below Content/TierPaks, and its loose files, such as
// the desktop tier's libraries and every tier's pipeline list) are not in the start-up prefetch, so the engine's first reads went
// to the network before a whole-file copy existed. When the page picks a tier it names it here ('desktop', 'deferred', or
// 'mobile' for forward), and that tier's start files begin their whole-file loads before the engine reads them; no file of
// another tier loads
const TIERS = ['forward', 'deferred', 'desktop'];
const isTierFile = (url, entry, tier) => !!entry && entry.tier === tier && !isTierContainer(url, entry);
// Only the loose files the engine reads during its start are prefetched: the global shader map, the global shader library and
// the pipeline prewarm list (Lyra's desktop tier: 3 of 14 loose files, 44 of 55 MB). The project's chunk libraries and the
// cook's shader type and asset info files are not read on the way to the first frame; a read of one still loads it whole (fill)
// when it comes. The other 11 files loading alongside the start-up containers made the desktop tier's ready line 0.4 s later
// unshaped; the start files are still prefetched as early as before, since the global library is on the engine's critical path
// (waiting for the start-up containers before loading them put the ready line 1.3 s later at 300 Mbit/s)
const isTierBootFile = (url) => /^(?:GlobalShaderCache-|ShaderArchive-Global-|PipelinePrewarm-)/i.test(url.split('/').pop());
// A tier's start files: its shader container (.ucas, .utoc, .pak: the engine mounts it and opens its libraries on the way to its
// first frame) and its loose start files
// (a late file of the tier loads at this page's ready release, prefetchLate, or after a release at a fallback's re-post or at a pick
// that follows the ready release: prefetchTier)
const tierStartFiles = (map, tier) => [...map.entries()]
  .filter(([url, entry]) => (isTierContainer(url, entry) && entry.tier === tier && !isLate(entry)) || (isTierFile(url, entry, tier) && isTierBootFile(url)));
async function prefetchTier(clientId, posted) {
  if (stoppedPages.has(clientId)) return;   // (stopLoads)
  const tier = posted === 'mobile' ? 'forward' : posted;
  if (!TIERS.includes(tier)) return;
  const map = await manifestFor(clientId);
  if (stoppedPages.has(clientId)) return;   // (a stop while the list was read)
  // a second post is the re-post of a fallback: the tier the RHI runs
  const repost = tierPicked.has(map);
  tierPicked.set(map, tier);
  // a tier known to run that arrives after the late release (it skipped this tier's late files: a warm or 20 s release loads none,
  // and the page's ready release only the tier it knew then): a fallback's re-post, or any post after the page's ready release (the
  // RHI has decided by then). Its late files load now, once, and this message holds the worker until they are stored (the start
  // files below do not wait for them). A first pick after a release before ready is a guess: its tier's late files wait for ready
  let late = [];
  if (released.has(map) && (repost || readyReleased.has(map)) && !lateTiersLoaded(map).has(tier)) {
    lateTiersLoaded(map).add(tier);
    late = [...map.entries()].filter(([url, entry]) => isLate(entry) && entry.tier === tier && cacheable(url, entry));
    if (late.length) post({ type: 'log', text: `SW LATE ${tier} picked after the release: ${late.length} late files of the tier load now` });
  }
  const lateStored = Promise.all(late.map(([url, entry]) => fillFor(clientId, url, entry).then(() => writes.get(url + '?v=' + entry.sha1)).catch(() => {})));
  try {
    await prefetchTierStart(clientId, map, tier);
  } finally {
    await lateStored;
  }
}
async function prefetchTierStart(clientId, map, tier) {
  // a warm visit waits for the pick to release the late containers: only then is it known which tier's start files count. The
  // release's files are held by this message too, after the start files (which never wait for them)
  const warm = await releaseLateIfWarm(clientId, map, tier);
  try {
    await loadTierStart(clientId, map, tier);
  } finally {
    if (warm) await warm.release;
  }
}
async function loadTierStart(clientId, map, tier) {
  // the game's script and wasm loads end first (Chrome failed the wasm read with net::ERR_BLOB_OUT_OF_MEMORY when these files
  // loaded alongside it); the page posts after the wasm compiled, so this only holds a page that posts earlier
  const code = [...map.entries()].filter(([url]) => /\/Binaries\/Wasm\/[^/]+\.(js|wasm)$/.test(url))
    .map(([url, entry]) => pending.get(url + '?v=' + entry.sha1)).filter(Boolean);
  if (code.length) {
    post({ type: 'log', text: `SW TIER ${tier} waits for ${code.length} code loads` });
    await Promise.all(code);
  }
  const files = tierStartFiles(map, tier).filter(([url, entry]) => cacheable(url, entry));
  const later = [...map.entries()].filter(([url, entry]) => entry.tier === tier && !files.some(([u]) => u === url));
  if (!files.length && !later.length) return;
  post({ type: 'log', text: `SW TIER ${tier}: ${files.length} start files (${files.map(([url]) => url.split('/').pop()).join(', ')}); ` +
    `${later.length} more load when read` });
  await Promise.all(files.map(([url, entry]) => fillIfRoom(clientId, url, entry)));
}
// A tier's start file loads when it is stored already or its load is under way or done in this worker (no room needed), or when
// it fits. The room check only asks (fits(..., false)): a prefetch that finds no room skips the file, which then loads when read,
// and never marks the storage low for every later file (an estimate taken while another load writes can be stale). It resolves
// once the file's cache writes are done too, so the message event that waits for it (waitUntil) holds the worker until then
async function fillIfRoom(page, url, entry) {
  const key = url + '?v=' + entry.sha1;
  const loading = () => pending.has(key) || blobs.has(key);   // asked again after each wait: a read may start the load meanwhile
  const cache = loading() ? null : await openStore();
  const lookup = !!cache && !loading() && await mayBeStored(key);
  const stored = lookup && !loading() && !!(await cachedResponse(cache, key));
  if (!loading() && !stored) {
    // a load an earlier visit cut off resumes after the pieces it stored: only the rest needs room
    const kept = lookup && !entry.parts && entry.size ? (await storedPieces(cache, key)).length * CACHE_PART_BYTES : 0;
    if (!loading() && !(await fits(Math.max(0, entry.size - kept), false))) {
      post({ type: 'log', text: `SW TIER ${url.split('/').pop()} not prefetched: no room now (it loads when read)` });
      return;
    }
  }
  await fillFor(page, url, entry);
  const writing = writes.get(key);
  if (writing) await writing;
}

// Each page reads the build it booted with. The page posts the wasm-cache.json it read ('bind'); its requests,
// and those of its Workers (a Worker client is matched to its page by the time it first asks: the most recently bound live
// page), are answered from that list, so a deploy (a new list) or a worker restart never hands a running game the next
// build's files. The bindings are kept in this scope's cache (a restarted worker reads them back), and prune() keeps every
// file a live page's build still names
const INTERNAL = new URL('__ue/', self.registration.scope).href;   // this worker's own entries in the cache
const bound = new Map();         // window client id -> {map, at}
const workerPage = new Map();    // worker client id -> window client id
let bindingsRead = null;
function readBindings() {
  if (!bindingsRead) {
    bindingsRead = (async () => {
      try {
        const cache = await openStore();
        for (const request of await cache.keys()) {
          if (!request.url.startsWith(INTERNAL + 'bind/')) continue;
          const id = decodeURIComponent(request.url.slice((INTERNAL + 'bind/').length));
          const saved = await (await cache.match(request)).json().catch(() => null);
          if (saved && Array.isArray(saved.files) && !bound.has(id)) bound.set(id, { map: indexManifest(saved.files), at: saved.at || 0 });
        }
      } catch (e) { /* no bindings */ }
    })();
  }
  return bindingsRead;
}
async function bind(id, files) {
  if (!Array.isArray(files) || !files.length) return;
  // bound at once, before the stored bindings are read (they never replace a page's own, readBindings): the page's reads that
  // follow its 'bind' are its own (pageOf, stopLoads) even while the first open of the cache still waits (openStore)
  const at = Date.now();
  bound.set(id, { map: indexManifest(files), at });
  await readBindings();
  try { await (await openStore()).put(INTERNAL + 'bind/' + encodeURIComponent(id), new Response(JSON.stringify({ files, at }))); } catch (e) { /* quota */ }
}
async function livePages() {
  try { return new Set((await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).map((c) => c.id).filter(Boolean)); } catch (e) { return new Set(); }
}
// The list for a request from this client (a page or one of its Workers); the newest list when it is not bound
async function manifestFor(clientId) {
  // (the data cache off: nothing is listed, so every read goes to the network, also a still-open page's bound list's)
  if (killed) return new Map();
  await readBindings();
  if (killed) return new Map();
  if (clientId && bound.has(clientId)) return bound.get(clientId).map;
  if (clientId && workerPage.has(clientId) && bound.has(workerPage.get(clientId))) return bound.get(workerPage.get(clientId)).map;
  if (clientId && bound.size) {
    let client = null;
    try { client = await self.clients.get(clientId); } catch (e) { client = null; }
    if (client && client.type !== 'window') {
      const live = await livePages();
      const newest = [...bound.entries()].filter(([id]) => live.has(id)).sort((a, b) => b[1].at - a[1].at)[0];
      if (newest) { workerPage.set(clientId, newest[0]); return newest[1].map; }
    }
  }
  return manifest();
}
async function prefetchFile(clientId, url) {
  if (stoppedPages.has(clientId)) return;   // (stopLoads)
  const fill = (url, entry) => fillFor(clientId, url, entry);   // (none once this page has stopped)
  const map = await manifestFor(clientId);
  const href = new URL(url, self.registration.scope).href;
  const entry = map.get(href);
  if (!entry) { post({ type: 'log', text: 'SW PRIME not listed: ' + url }); return; }
  post({ type: 'log', text: 'SW PRIME ' + href.split('/').pop() });
  // (a load under way, or one whose download is over and whose writes are not: this page's too, room or not)
  const key = href + '?v=' + entry.sha1;
  if (pending.has(key) || (loads.has(key) && !loadAborted(loads.get(key)))) { await fill(href, entry); return; }
  if (cacheable(href, entry) && await fits(entry.size)) await fill(href, entry);
}
// from: 'page', the game is ready (the page's 'prefetch-late'); 'timer', the worker's own release 20 s after the boot containers;
// 'warm', a warm visit that releases the late containers at once, during the start. posted: the tier the page's ready release
// names ('mobile' for forward, as in 'prefetch-tier')
async function prefetchLate(clientId, from, posted) {
  if (stoppedPages.has(clientId)) return;   // (stopLoads)
  const map = await manifestFor(clientId);
  if (stoppedPages.has(clientId)) return;   // (a stop while the list was read: a shared list is not released for it)
  released.add(map);
  lateReleased = true;
  const started = from !== 'warm';
  // A late file of one tier, tagged "tier" (its cold shader code), loads with a release only at the page's ready release, for the
  // tier known then: the RHI has decided by ready, and a fallback's re-post has replaced the pick. A release before ready (a warm
  // visit's, or the worker's 20 s one) loads only the untagged late files, so a start whose RHI falls back from the pick never loads
  // the pick's cold code; the tier's late files then load at ready, or at a fallback's re-post that comes before it (prefetchTier;
  // a first pick after such a release is a guess and loads none). The tier the message names comes first: this worker may have
  // restarted since the pick (tierPicked is in its memory only); a message with no known tier (an older page) uses the pick or re-post
  const named = posted === 'mobile' ? 'forward' : posted;
  const tier = from !== 'page' ? undefined : TIERS.includes(named) ? named : tierPicked.get(map);
  if (from === 'page') readyReleased.add(map);
  const late = pageLate(map, tier);
  if (tier) lateTiersLoaded(map).add(tier);
  post({ type: 'log', text: `SW LATE released: ${late.length} files (${late.map(([url]) => url.split('/').pop()).join(', ')}), tier ${tier || 'none'}` });
  // The later chunks' containers (the gameplay maps) load first, and the late text pak's chunk (a late .pak: text and fonts a
  // visit rarely reads; 62 MB of Brotli on Lyra) after them: sharing the link with it, a first visit's travel to a map soon after
  // ready waited for that map's container (a read of a container still loading waits until its sequential load reaches the
  // offset): Lyra's front end to L_Expanse at 50 Mbit/s took 5.1 s (desktop) and 3.3 s (mobile) longer
  const chunkOf = (url) => url.split('/').pop().split('-')[0].toLowerCase();
  const textChunks = new Set(late.filter(([url]) => /\.pak$/i.test(url)).map(([url]) => chunkOf(url)));
  const textPak = ([url]) => textChunks.has(chunkOf(url));
  const wanted = late.filter(([url, entry]) => cacheable(url, entry));
  await Promise.all(wanted.filter((file) => !textPak(file)).map(([url, entry]) => fillFor(clientId, url, entry)));
  await Promise.all(wanted.filter(textPak).map(([url, entry]) => fillFor(clientId, url, entry)));
  // the message that released holds the worker until these files are stored too
  await Promise.all(wanted.map(([url, entry]) => writes.get(url + '?v=' + entry.sha1)).filter(Boolean).map((w) => w.catch(() => {})));
  // (this page's own visit: a return visit's, or a module of its list this worker's load read through the HTTP cache)
  const returning = !!storedAtStart.get(clientId);
  if (started && (returning || [...map.entries()].some(([url, entry]) => httpLoaded.has(url + '?v=' + entry.sha1)))) {
    await new Promise((resolve) => setTimeout(resolve, 5000));
    await fillHttpCache(map, clientId, returning);
  }
}
// The browser keeps the code it compiled for a WebAssembly module beside the HTTP cache entry the module came from, and a
// return visit compiles the HTTP cache's copy of the game's module when there is one (wasm-loader.js). So this worker's own
// whole-file load of the module goes through the HTTP cache (force-cache, viaHttpCache): the one download of the first visit
// leaves the browser its copy too. 5 s after that visit's ready this worker checks whether the browser kept it and records
// the answer, so the next visit compiles the HTTP cache's copy, and a module the browser did not keep is never downloaded
// for it again. (UE-410984: the load used no-store and the copy was made by a second download of the whole module, 5 s after
// the first return visit's ready.) Its URL carries the file's
// sha1, so a cached copy is always current. A module an earlier worker stored without that copy (its load used no-store, or
// the load resumed: a Range answer is not the whole file) is copied as before: one download, on its first return visit, at idle
// The outcome is kept in this scope's cache (HTTP_COPY), so each copy is made once per module and browser profile, not on every
// worker start (UE-410984: the in-memory record of earlier builds was lost with each worker, and every return visit downloaded
// the module again): {held: {sha1: bytes} of modules the HTTP cache kept, refused: {sha1: bytes} of those it did not keep, limit:
// the smallest size a copy's download found it did not keep} (bytes: the response's Content-Length, the size the HTTP cache keeps).
// The copy is checked with only-if-cached at once: Chrome drops an entry over its per-entry limit (an eighth of its cache size,
// which it sizes per machine) without an error. Measured, Chrome 157 on Linux: --disk-cache-size 320 MB kept 40 MB and not 45 MB,
// 200 MB kept 25 MB and not 30 MB, the default kept 100 MB and not 150 MB; the reporter's Chrome 156 kept 30 MB and not 45 MB, so
// Lyra's 44.5 MB module fits on one machine and not on another, and no fixed size can stand for the limit. A refused module is
// not tried again, and no module as large as one a copy's download found refused is copied (its own load through the HTTP
// cache is still checked: that costs no download). The page asks the HTTP cache only for a
// module this record holds (wasm-loader.js earlyResponse: an only-if-cached miss is a red console error in Chrome)
const isWasm = (url) => /\/Binaries\/Wasm\/[^/]+\.wasm$/.test(url);
const storedAtStart = new Map();   // page -> its prefetch found its module in Cache Storage (a return visit)
const httpCopied = new Set();    // url?v=sha1 of modules this worker has dealt with (copied, found, refused), or whose copy is under way
const httpLoaded = new Map();    // url?v=sha1 -> wire bytes of modules whose whole body this worker's own load read through the HTTP cache
// the game's module, whole and unsplit (a file in parts or staged pieces has no single HTTP cache entry to compile from)
const viaHttpCache = (url, entry) => isWasm(url) && !entry.parts && !entry.body;
const HTTP_COPY = INTERNAL + 'http-copy';
async function readHttpCopy() {
  try {
    const stored = await (await openCache()).match(HTTP_COPY);
    const record = stored ? await stored.json() : null;
    const map = (name) => (record && record[name] && typeof record[name] === 'object' ? record[name] : {});
    return { held: map('held'), refused: map('refused'), limit: (record && Number(record.limit)) || 0 };
  } catch (e) { return { held: {}, refused: {}, limit: 0 }; }
}
// (one write at a time in this worker: each merges with what the one before it stored)
let httpCopyWrite = Promise.resolve();
const writeHttpCopy = (record, map) => (httpCopyWrite = httpCopyWrite.then(() => mergeHttpCopy(record, map), () => mergeHttpCopy(record, map)));
async function mergeHttpCopy(record, map) {
  // Pages of two builds can be live in one scope (prune keeps each live page's manifest), so the record is not cut to the
  // caller's list: it is merged with what is stored now (another page's write since this one read it) and keeps the newest
  // 16 modules of each kind, which bounds it across deploys
  const stored = await readHttpCopy();
  const listed = new Set([...map.values()].map((entry) => entry.sha1));
  const merged = (mine, theirs) => {
    const entries = Object.entries(theirs).filter(([sha1]) => !(sha1 in mine)).concat(Object.entries(mine));
    // this list's modules last, so they are the newest and stay
    entries.sort(([a], [b]) => Number(listed.has(a)) - Number(listed.has(b)));
    return Object.fromEntries(entries.slice(-16));
  };
  const saved = { held: merged(record.held, stored.held), refused: merged(record.refused, stored.refused), limit: Math.min(...[record.limit, stored.limit].filter((x) => x > 0), Infinity) };
  if (!Number.isFinite(saved.limit)) saved.limit = 0;
  try { await (await openCache()).put(HTTP_COPY, new Response(JSON.stringify(saved), { headers: { 'Content-Type': 'application/json' } })); } catch (e) { /* quota */ }
}
const httpHeld = (key) => fetch(key, { cache: 'only-if-cached', mode: 'same-origin' })
  .then((r) => { if (r.body) r.body.cancel().catch(() => {}); return r.ok; }, () => false);
// (returning: the page's prefetch found its module stored, so a module stored without an HTTP cache copy may be copied)
async function fillHttpCache(map, page, returning) {
  let record = null;
  for (const [url, entry] of map.entries()) {
    if (!isWasm(url) || entry.parts) continue;
    const key = url + '?v=' + entry.sha1;
    if (httpCopied.has(key)) continue;
    httpCopied.add(key);
    const name = url.split('/').pop();
    const wire = entry.br || entry.size || 0;
    let done = false;
    try {
      if (!record) record = await readHttpCopy();
      const known = !!record.held[entry.sha1];
      // (a module this worker's load just read through the HTTP cache is asked about even so: the probe costs no download)
      if (!known && !httpLoaded.has(key) && (record.refused[entry.sha1] || (record.limit && wire >= record.limit))) {
        post({ type: 'log', text: `SW HTTP_COPY ${name} skipped: ${record.refused[entry.sha1] || wire} bytes, the HTTP cache did not keep ${record.refused[entry.sha1] || record.limit}` });
        done = true;
        continue;
      }
      // one copy already there (this record, or one an earlier worker made before the record existed): no download. A held
      // copy the browser has since evicted is copied again (the page's one probe of it missed); a later visit this worker
      // serves asks again (not done: only a copy or a refusal is final)
      if (await httpHeld(key)) {
        httpLoaded.delete(key);   // (its load's copy is checked: a later miss is an eviction, copied again on a return visit)
        if (!known) { record.held[entry.sha1] = wire; await writeHttpCopy(record, map); }
        continue;
      }
      if (known) { delete record.held[entry.sha1]; await writeHttpCopy(record, map); }
      // this worker's load read the module's whole body through the HTTP cache and the browser did not keep it (over its
      // per-entry limit): recorded without a second download. Only this module is: a miss here can also be an eviction since the
      // load, and the size limit is kept to spare a copy's download, which a later module's own load does not need
      if (httpLoaded.has(key)) {
        const sent = httpLoaded.get(key) || wire;
        record.refused[entry.sha1] = sent;
        await writeHttpCopy(record, map);
        done = true;
        post({ type: 'log', text: `SW HTTP_COPY ${name}: not kept by the HTTP cache (${sent} bytes, over its per-entry limit); not tried again` });
        continue;
      }
      // a module this worker's load did not read through the HTTP cache is copied only on this page's return visit, and only
      // while the data cache holds it (stored whole or in pieces, as cachedResponse reads it)
      const store = await openCache();
      if (!returning || (!(await store.match(key)) && !(await store.match(key + '&parts')))) continue;
      if (stoppedPages.has(page)) return;   // (stopLoads; a stop during the copy aborts it)
      if (!pageAborts.has(page) && typeof AbortController === 'function') pageAborts.set(page, new AbortController());
      const response = await fetch(key, pageAborts.has(page) ? { cache: 'force-cache', signal: pageAborts.get(page).signal } : { cache: 'force-cache' });
      if (response.ok && response.body) {
        // the HTTP cache keeps what passes. blob() drains the body inside the browser (Chrome hands the network's data pipe to
        // its Blob registry), where a reader loop took every chunk of the module into this worker's JS heap (Lyra: 168 MB of
        // garbage in the page's renderer, 5 s after the first return visit's ready, until the worker's next GC)
        await response.blob();
        // the HTTP cache keeps the body as it came (Brotli where the host sent it): its size is what the limit counts
        const sent = Number(response.headers.get('Content-Length')) || wire;
        const kept = await httpHeld(key);
        if (kept) record.held[entry.sha1] = sent;
        else { record.refused[entry.sha1] = sent; record.limit = record.limit ? Math.min(record.limit, sent) : sent; }
        await writeHttpCopy(record, map);
        done = true;
        post({ type: 'log', text: 'SW HTTP_COPY ' + name + (kept ? '' : `: not kept by the HTTP cache (${sent} bytes, over its per-entry limit); not tried again`) });
      } else {
        post({ type: 'log', text: 'SW HTTP_COPY ' + name + ': HTTP ' + response.status });
      }
    } catch (e) {
      post({ type: 'log', text: 'SW HTTP_COPY ' + name + ' failed: ' + e });
    } finally {
      if (!done) httpCopied.delete(key);   // a failed copy is tried again on a later return visit
    }
  }
}
// The bound file lists whose start-up files were all cached at prefetch() while an untagged late container was not: the untagged late
// containers load at the tier pick when that tier's start files are cached too. Resolves to {release} (the release's promise, for the
// caller's waitUntil) when it released
const warmAtPick = new WeakSet();
async function releaseLateIfWarm(clientId, map, tier) {
  if (!warmAtPick.has(map)) return;
  warmAtPick.delete(map);
  if (released.has(map)) return;
  const store = await openStore();
  const stored = async ([url, entry]) => { const key = url + '?v=' + entry.sha1; return !!(await store.match(key + '&parts')) || !!(await store.match(key)); };
  for (const file of tierStartFiles(map, tier)) {
    if (!(await stored(file))) {
      post({ type: 'log', text: `SW LATE waits: the ${tier} tier's ${file[0].split('/').pop()} is not cached` });
      return;
    }
  }
  // (only the untagged late files count: a warm release loads no tier's late file, and another tier's cold code, never loaded on
  // this device, would make every settled visit release during its start)
  let lateMissing = false;
  for (const file of pageLate(map, undefined)) if (!(await stored(file))) { lateMissing = true; break; }
  if (!lateMissing || released.has(map)) return;
  post({ type: 'log', text: `SW LATE at once (every boot file is cached, the ${tier} tier's too; a late one is not)` });
  return { release: prefetchLate(clientId, 'warm').catch(() => {}) };
}
async function prefetch(clientId) {
  if (stoppedPages.has(clientId)) return;   // (stopLoads)
  const map = await manifestFor(clientId);
  const rank = (url) => url.endsWith('.wasm') ? 0 : url.endsWith('.js') ? 1 : url.endsWith('.pak') ? 2 : url.endsWith('.utoc') ? 3 : url.includes('/global.') ? 4 : 5;
  const wanted = [...map.entries()]
    .filter(([url, entry]) => /\/Binaries\/Wasm\/[^/]+\.(js|wasm)$/.test(url) || /\/Content\/Paks\//.test(url) || (WAVES && entry.wave !== undefined))
    .sort((a, b) => rank(a[0]) - rank(b[0]));
  // the game's script and wasm first, alone, so a slow link spends its bandwidth on what the engine needs to start
  // (at 50 Mbit: with every file at once the runtime came up 2.3 s later); the containers follow, and a
  // read the engine makes meanwhile still starts its file's load at once (fill)
  // Only the game's binaries go first; a loose file with a wave (sw.js?waves=1), script or not, waits for its wave
  const isBinary = (url) => /\/Binaries\/Wasm\/[^/]+\.(js|wasm)$/.test(url);
  const code = wanted.filter(([url]) => isBinary(url));
  // (a tier's container, below Content/TierPaks, loads at that tier's pick (prefetchTier) or at the engine's first read of it, never
  // with the start-up data)
  const data = wanted.filter(([url, entry]) => !isBinary(url) && !isLate(entry) && !isTierContainer(url, entry));
  // A visit that finds every boot file cached has no boot download to protect: the late containers load now
  const store = await openStore();
  let storedNow = false;
  for (const [url, entry] of code) if (isWasm(url) && await store.match(url + '?v=' + entry.sha1 + '&parts')) storedNow = true;
  storedAtStart.delete(clientId);
  storedAtStart.set(clientId, storedNow);
  if (storedAtStart.size > 32) storedAtStart.delete(storedAtStart.keys().next().value);   // (the oldest pages': bounded)
  let warm = true;
  for (const [url, entry] of code.concat(data)) {
    const key = url + '?v=' + entry.sha1;
    if (!(await store.match(key + '&parts')) && !(await store.match(key))) { warm = false; break; }
  }
  // A stage with files of one tier (its container, its loose start files, its late cold code) is warm only when the picked tier's
  // start files are cached too: a forward start after deferred visits still downloads the forward container, and the late
  // containers would share the link with it. Which tier's start files count is known at the pick (prefetchTier ->
  // releaseLateIfWarm); a warm release loads only the untagged late files, the tier's at ready
  const tiered = [...map.values()].some((entry) => entry.tier);
  // ... unless the late containers are all cached too (+0.5 s on a settled warm visit otherwise), when they need no fill at all
  let lateMissing = false;
  if (warm && !tiered) {
    for (const [url, entry] of pageLate(map, undefined)) {
      const key = url + '?v=' + entry.sha1;
      if (!(await store.match(key + '&parts')) && !(await store.match(key))) { lateMissing = true; break; }
    }
  }
  // a release started here is held by this message too, after its own loads (which never wait for it)
  let warmRelease = null;
  if (warm && !released.has(map)) {
    if (tiered) {
      warmAtPick.add(map);
      if (tierPicked.has(map)) warmRelease = releaseLateIfWarm(clientId, map, tierPicked.get(map)).then((w) => w && w.release);
    } else if (lateMissing) {
      post({ type: 'log', text: 'SW LATE at once (every boot file is cached, a late one is not)' });
      warmRelease = prefetchLate(clientId, 'warm');
    }
  }
  const heldRelease = warmRelease ? warmRelease.catch(() => {}) : null;
  // (a start-up container's load already under way is this page's too while its code loads: no other page's stop aborts it)
  for (const [url, entry] of data) { const key = url + '?v=' + entry.sha1; if (pending.has(key) && loads.has(key)) interest(key, clientId); }
  await Promise.all(code.filter(([url, entry]) => cacheable(url, entry)).map(([url, entry]) => fillFor(clientId, url, entry)));
  // Ahead of the containers themselves, and only for one not in the cache yet (measured: every repeat visit fetched the
  // tails again, about 0.94 MB, though the whole container was already stored); a container's staged head too
  const cache = await openStore();
  for (const [url, entry] of data) {
    const key = url + '?v=' + entry.sha1;
    // (only for a container this worker loads whole, with a usable layout, and has not loaded or given up on yet: its pieces
    // answer reads only while that load runs)
    if (piecedLayoutProblem(entry) === null && cacheable(url, entry) && !blobs.has(key) && !failed.has(key) && !(await cachedResponse(cache, key))) {
      if (stoppedPages.has(clientId)) return;   // (stopLoads)
      // (the pieces are this page's load until the file's own load starts: a stop aborts them too; none for a load a stop aborted)
      if (loadAborted(interest(key, clientId))) continue;
      for (const which of ['head', 'tail']) if (entry[which]) loadPiece(url, entry, which);
    }
  }
  const fills = data.filter(([url, entry]) => cacheable(url, entry));
  if (WAVES) {
    const waveOf = ([, entry]) => (typeof entry.wave === 'number' ? entry.wave : entry.size <= SMALL_FILE_BYTES ? 0 : 1);
    const waves = [...new Set(fills.map(waveOf))].sort((a, b) => a - b);
    post({ type: 'log', text: 'SW WAVES ' + waves.map((w) => w + ': ' + fills.filter((f) => waveOf(f) === w).length).join(', ') + ' files' });
    // the waves wait for their files' loads only: a container's pieces belong to its load (fill -> fetchPieces), which gives up on a
    // stalled head or tail after PIECE_STALL_MS, so no piece request can hold a wave
    await Promise.all(fills.filter((f) => waveOf(f) === waves[0]).map(([url, entry]) => fillFor(clientId, url, entry)));
    for (const wave of waves.slice(1)) await Promise.all(fills.filter((f) => waveOf(f) === wave).map(([url, entry]) => fillFor(clientId, url, entry)));
  } else {
    await Promise.all(fills.map(([url, entry]) => fillFor(clientId, url, entry)));
  }
  // The page releases the later chunks' containers when the game is ready (wasm-loader.js: 'ue-ready' or the ready line);
  // only if it has not 20 s after the boot containers are in does the worker release the untagged ones itself (a tier's late files
  // wait for the page's ready release, or a re-post, when the tier the RHI runs is known)
  // (after the picked tier's start files too: they are not start-up data above, and the first frame may still need them)
  setTimeout(async () => {
    if (released.has(map) || stoppedPages.has(clientId)) return;
    const tier = tierPicked.get(map);
    const loads = tier ? tierStartFiles(map, tier).map(([url, entry]) => pending.get(url + '?v=' + entry.sha1)).filter(Boolean) : [];
    if (loads.length) await Promise.all(loads.map((load) => load.catch(() => null)));
    if (released.has(map)) return;
    post({ type: 'log', text: 'SW LATE 20 s after the boot containers (the page released nothing)' + (loads.length ? `, after the ${tier} tier's start files` : '') });
    prefetchLate(clientId, 'timer');
  }, 20000);
  await heldRelease;
}

// (the mount's read of the container's end waited 918 ms for the sequential download): a container's last
// MiBs, staged as "<file>.tail" (UAT's -WasmContainerPieces or a stage tool, wasm-cache.json "tail": {url, offset, size, sha1}),
// answer reads there before the whole file is in; so does a container's first MiBs, "<file>.head" ("head", offset 0). A
// container that also has a "body" (the bytes between) is loaded as head, body and tail, the head and tail being the ones
// loaded ahead of it, so no byte crosses the link twice
// Range reads go to the network until their bytes (at 50 Mbit/s on one large game: interactive 53.7 -> 40.6 s)
// arrive in the whole-file load; sw.js?ranges=wait (the page's ?swranges=wait) waits for them instead, as before
const RANGES_TO_NETWORK = new URL(self.location.href).searchParams.get('ranges') !== 'wait';
// sw.js?isolate=1 (the page's <meta name="ue-sw-isolation" content="1">, setting InjectIsolationHeaders): for a
// host that cannot send COOP/COEP (a plain static host, GitHub Pages), the worker adds them to every same-origin response it
// passes on, so the page becomes cross-origin isolated after one reload (wasm threads need SharedArrayBuffer)
const ISOLATE = new URL(self.location.href).searchParams.get('isolate') === '1';
// sw.js?late=early (the page's <meta name="ue-sw-late-fill" content="early">): a late container's first range read before the
// release starts its one whole-file load, at low fetch priority so the start-up downloads keep the link, and later reads take
// what has arrived (else a range from the network, as before). By default those reads are network ranges and the whole file
// loads at the release, so the bytes read early cross the link twice
const EARLY_LATE_FILL = new URL(self.location.href).searchParams.get('late') === 'early';
const lowPriority = new Set();   // url?v=sha1 of the late containers whose load a read started early
// sw.js?waves=1 (the page's <meta name="ue-sw-waves" content="1">): the start-up containers load in waves instead of all at once.
// Wave 0 (with the containers' tails): the small files the engine reads first, the .pak and .utoc indexes and any container of
// SMALL_FILE_BYTES or less (the fetch backend reads a file of two chunks or less whole when it sizes it, so it waits for the whole
// file); then wave 1 and up, the large containers, so the small files no longer share the link with them. A list entry's "wave"
// (a stage tool's own order; a loose file with one joins the prefetch) overrides the size rule. Off by default: all at once
const WAVES = new URL(self.location.href).searchParams.get('waves') === '1';
const SMALL_FILE_BYTES = 2 * 1024 * 1024;
// A staged head or tail is small and asked for first: one still out PIECE_STALL_MS after the rest of its container's load is in has
// stalled, and the load goes on without it (the whole file, or the network range a resumed load asks for anyway)
const PIECE_STALL_MS = 5000;
// Only what isolation needs: the game page's own navigation (the scope's index) and same-origin Worker scripts;
// other pages in scope (a stage at a site's root), cross-origin and CORS responses are passed on as they are
function isGamePage(url) {
  const path = new URL(url).pathname;
  const scope = new URL(self.registration.scope).pathname;
  return path === scope || path === scope + 'index.html';
}
function isolated(response, request) {
  if (!ISOLATE || !response || response.type === 'opaque' || response.type === 'cors' || response.status === 0) return response;
  if (request) {
    const sameOrigin = new URL(request.url).origin === new URL(self.registration.scope).origin;
    const wanted = request.mode === 'navigate' ? isGamePage(request.url) : (request.destination === 'worker' || request.destination === 'sharedworker');
    if (!sameOrigin || !wanted) return response;
  }
  const h = new Headers(response.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'require-corp');
  h.set('Cross-Origin-Resource-Policy', 'cross-origin');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers: h });
}
// A piece is keyed by its container's sha1 and its own place and sha1, so a stage that lays the same file out again never
// answers from an earlier layout's piece
const tails = new Map();  // url?v=sha1#head|tail@offset+size:sha1 -> promise of {offset, bytes} (null when the piece is unusable)
// url?v=sha1 -> the end of a container's pieced load: its whole-file fallback starting, or the load done (fetchPieces, fill). It
// ends the waits of reads on the container's head or tail, which then take their bytes from the file's load
const loadEnds = new Map();
function loadEnded(key) {
  if (!loadEnds.has(key)) { let end = null; const promise = new Promise((resolve) => { end = resolve; }); loadEnds.set(key, { promise, end, ended: false }); }
  return loadEnds.get(key);
}
function endLoad(key) { const e = loadEnded(key); e.ended = true; e.end(); }
// The one layout check for a container staged as pieces (wasm-cache.json "head", "body", "tail"), which the prefetch, the read
// path (tailRead) and the pieced load (fetchPieces) all use: a head at offset 0, a body right after it whose listed size (when
// given) fits, a tail that ends where the container ends, and a valid 40-hex sha1 on every piece listed. A container that fails it
// is not pieced at all: its file loads whole and none of its pieces is loaded or answers a read. null when usable, else why not
function piecedLayoutProblem(entry) {
  if (!(entry.head || entry.body || entry.tail) || !(entry.size > 0)) return 'no pieces';
  const hex = (piece) => /^[0-9a-f]{40}$/i.test((piece && piece.sha1) || '');
  const headSize = entry.head ? entry.head.size : 0;
  if (entry.head && ((entry.head.offset || 0) !== 0 || !(headSize > 0) || !hex(entry.head))) return 'the head';
  if (entry.tail && (!(entry.tail.size > 0) || entry.tail.offset + entry.tail.size !== entry.size || entry.tail.offset < headSize || !hex(entry.tail))) return 'the tail';
  if (entry.body) {
    const bodySize = (entry.tail ? entry.tail.offset : entry.size) - headSize;
    if ((entry.body.offset || 0) !== headSize || !(bodySize >= 0) || (typeof entry.body.size === 'number' && entry.body.size !== bodySize) || !hex(entry.body)) return 'the body';
  }
  return null;
}
function loadPiece(url, entry, which) {
  const piece = entry[which];
  const key = `${url}?v=${entry.sha1}#${which}@${piece.offset || 0}+${piece.size ?? ''}:${piece.sha1}`;
  if (!tails.has(key)) {
    const pieceUrl = new URL(piece.url, self.registration.scope).href + '?v=' + piece.sha1;
    tails.set(key, fetch(pieceUrl, signalled(url + '?v=' + entry.sha1, { cache: 'no-store' }))
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then(async (buffer) => {
        if (!buffer) return null;
        // only the listed piece answers reads or joins the file: its size and its sha1 (sha1Matches) must match the list
        if ((typeof piece.size === 'number' && buffer.byteLength !== piece.size) || !(await sha1Matches([new Blob([buffer])], piece.sha1))) {
          post({ type: 'log', text: `SW PIECE ${which} of ${url.split('/').pop()} does not match the list: not used` });
          return null;
        }
        return { offset: piece.offset || 0, bytes: new Uint8Array(buffer) };
      })
      .catch(() => null));
  }
  return tails.get(key);
}
async function tailRead(entry, range, url) {
  if (!(entry.head || entry.tail) || piecedLayoutProblem(entry) !== null) return null;   // only a usable layout's pieces answer reads
  const match = /^bytes=(\d+)-(\d*)$/.exec(range || '');
  if (!match) return null;
  const first = Number(match[1]);
  const last = match[2] === '' ? entry.size - 1 : Math.min(Number(match[2]), entry.size - 1);
  if (first > last) return null;
  const which = entry.tail && first >= entry.tail.offset ? 'tail' : entry.head && last < entry.head.size ? 'head' : null;
  if (!which) return null;
  // the read waits for the piece only while the file's load runs and has not ended (fallen back to the whole file, or done)
  const key = url + '?v=' + entry.sha1;
  const job = pending.get(key);
  if (!job) return null;
  const ends = loadEnded(key);
  // (the wait also ends with the file's own load, whichever way it ends)
  const tail = ends.ended ? null : await Promise.race([loadPiece(url, entry, which), ends.promise.then(() => null), job.then(() => null, () => null)]);
  if (!tail || tail.offset > first || tail.offset + tail.bytes.byteLength < last + 1) return null;
  const bytes = tail.bytes.slice(first - tail.offset, last + 1 - tail.offset);
  post({ type: 'log', text: `SW ${which.toUpperCase()} ${url.split('/').pop()} ${first}-${last}` });
  return new Response(bytes, { status: 206, headers: headers(typeOf(url), {
    'Content-Range': `bytes ${first}-${last}/${entry.size}`, 'Content-Length': String(last - first + 1) }) });
}
// OLD_CACHES were one name for the whole origin (v1): another folder's game on this origin, still on a v1 worker, may be reading
// from it. It is deleted only when no page outside this scope is open on the origin (ISEC-11867); else a later activation or a
// page's bind here tries again. A page inside this scope counts as another game's too unless this worker controls it: a deeper
// folder's game has its own, more specific registration, and its v1 worker reads the old name
let oldCachesGone = false;
async function deleteOldCaches() {
  if (oldCachesGone) return;
  let pages = [];
  let ours = [];
  try {
    pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    ours = await self.clients.matchAll({ type: 'window' });
  } catch (e) { return; }
  const controlled = new Set(ours.map((page) => page.id));
  if (pages.some((page) => !controlled.has(page.id))) return;
  oldCachesGone = true;
  for (const name of OLD_CACHES) { try { await caches.delete(name); } catch (e) { /* the next worker tries again */ } }
}
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  indexStore();
  await self.clients.claim();
  // after the claim, so this scope's own open pages count as controlled
  await deleteOldCaches();
})()));

function indexManifest(entries) {
  const map = new Map();
  for (const e of entries) { if (e.url && e.sha1) map.set(new URL(e.url, self.registration.scope).href, e); }
  return map;
}

// A list that cannot be fetched (offline, a host error) falls back to the last good one kept in the cache, so
// reads still come from Cache Storage, and the next fetch waits MANIFEST_RETRY_MS (no request storm)
const MANIFEST_RETRY_MS = 10000;
function manifest() {
  if (!manifestPromise) {
    // (the off setting is acted on before anything opens the cache: openStore waits for this read, settled either way)
    const listed = fetch(new URL('wasm-cache.json', self.registration.scope), { cache: 'no-cache' })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(async (list) => { if (!Array.isArray(list)) await killSwitch(list); return list; });
    // (at most LIST_CHECK_MS: a list fetch that never settles, such as during an outage, must not hold a running game's reads
    // from the cache; the off setting is still acted on when the list arrives)
    if (!listChecked) listChecked = Promise.race([listed.then(() => {}, () => {}), new Promise((resolve) => setTimeout(resolve, LIST_CHECK_MS))]);
    manifestPromise = listed
      .then((list) => (Array.isArray(list) ? keepList(list) : [])).then(indexManifest).then((map) => { prune(map); return map; })
      .catch(async (e) => {
        setTimeout(() => { manifestPromise = null; }, MANIFEST_RETRY_MS);
        let list = [];
        try { const last = await (await openStore()).match(INTERNAL + 'list'); list = last ? await last.json() : []; } catch (x) { list = []; }
        post({ type: 'log', text: 'SW LIST_FAILED ' + e + (list.length ? ': using the last good list (' + list.length + ' files)' : ': no list kept') });
        return indexManifest(Array.isArray(list) ? list : []);
      });
  }
  return manifestPromise;
}
async function keepList(list) {
  try { await (await openStore()).put(INTERNAL + 'list', new Response(JSON.stringify(list))); } catch (e) { /* quota */ }
  return list;
}

async function killSwitch(list) {
  if (list && list.sw === 'off' && !killed) {
    post({ type: 'log', text: 'SW OFF: the host turned the data cache off (wasm-cache.json {"sw":"off"})' });
    post({ type: 'sw-off' });
    await turnOff();
  }
  return [];
}
// The data cache off for this worker's life: no open makes the cache again (openStore), nothing listed is read through it
// (an empty list), the cache is deleted and the worker unregistered. The kill switch above, or the page's 'off' message: the
// page read {"sw": "off"} itself (wasm-loader.js turnOffDataCache), on a visit this worker may not have seen (a hard reload)
async function turnOff() {
  if (killed) return;
  killed = true;
  cacheHandle = null;
  manifestPromise = Promise.resolve(new Map());
  try { await caches.delete(CACHE); } catch (e) { /* the page deletes it too */ }
  try { await self.registration.unregister(); } catch (e) { /* the page unregisters it too */ }
}

// does a file of this size fit what the origin may still store? (no estimate: assume it does)
// EngineTest (a 1.82 GB .ucas): a fill holds the whole file in the worker's memory and stores it piece by piece; Chrome's
// Cache.put failed ("Unexpected internal error") and every read of the file failed after it. A file over MAX_CACHED_FILE_BYTES,
// and every file not yet cached once a store failed for lack of room, is read from the network as ranges (never stored);
// each case is logged once
const MAX_CACHED_FILE_BYTES = 1024 * 1024 * 1024;
let storeBroken = false;
let notReadableFailures = 0;   // one transient NotReadableError does not mark the store broken
const uncachedLogged = new Set();
function cacheable(url, entry) {
  const why = entry.size > MAX_CACHED_FILE_BYTES ? 'over ' + (MAX_CACHED_FILE_BYTES >> 20) + ' MiB'
    : storeBroken ? 'a store failed for lack of room' : null;
  if (!why) return true;
  if (!uncachedLogged.has(url)) {
    uncachedLogged.add(url);
    post({ type: 'log', text: `SW UNCACHED ${url.split('/').pop()} ${entry.size}: ${why}; read from the network` });
  }
  return false;
}
// mark: false asks only (a prefetch's own decision): no room then does not mark the storage low for every later file
async function fits(bytes, mark = true) {
  if (storageLow) return false;
  try {
    const { quota, usage } = await self.navigator.storage.estimate();
    if (quota && usage !== undefined && usage + bytes > quota * 0.95) {
      if (!mark) return false;
      storageLow = true;
      post({ type: 'log', text: `SW STORAGE_LOW usage ${usage} + ${bytes} of quota ${quota}: reading from the network` });
      post({ type: 'storage-low', usage, quota, bytes });
      return false;
    }
  } catch (e) { /* no estimate in this browser */ }
  return true;
}

// a new deploy's list drops every cached file it no longer names (a removed file, an older version), so an update
// leaves no stale data in Cache Storage
// The files a live page's build still names are kept too (a tab on build N keeps build N's files after the
// deploy of N+1); a closed page's binding goes with the prune
async function prune(map) {
  if (!map || !map.size) return;
  await readBindings();
  const live = await livePages();
  const cache = await openStore();
  const maps = [map];
  for (const [id, b] of [...bound.entries()]) {
    if (live.has(id)) { maps.push(b.map); continue; }
    bound.delete(id);
    try { await cache.delete(INTERNAL + 'bind/' + encodeURIComponent(id)); } catch (e) { /* gone */ }
  }
  const keep = new Set();
  for (const m of maps) for (const e of m.values()) keep.add(new URL(e.url, self.registration.scope).href + '?v=' + e.sha1);
  for (const request of await cache.keys()) {
    if (request.url.startsWith(INTERNAL)) continue;
    const key = baseKey(request.url);
    if (!keep.has(key)) { await cache.delete(request); blobs.delete(key); }
  }
}

// A file is stored as authoritative (its index entry) only when its bytes hash to the list's sha1; a stale CDN
// body or a padded one is not stored, and what happens to it is the mismatch rule's (isCode, above: a code file is fetched once
// more and not run while it differs; a data file is read from the network with a warning). Files over 1 GiB are never hashed
// The stored file's SHA-1, one stored piece (CACHE_PART_BYTES, a disk-backed Blob) at a time: reading the whole file into one
// ArrayBuffer for crypto.subtle.digest (which copies its input again) held two more copies of each file in this worker while
// the download's own chunks were still alive (Lyra's 258 MB wasm and 192 MB pakchunk0). With memoryFile's release(), Lyra
// Development cold visits (4 each, mobile tier): renderer Pss at READY 2541 -> 2065 MiB, peak 2541 -> 2342, READY unchanged.
// WebCrypto has no incremental digest, so this is SHA-1 in JS (about 200 MB/s)
async function sha1Matches(pieces, sha1) {
  const hex = await sha1Of(pieces, sha1);
  return hex === null || hex === sha1.toLowerCase();
}
// the pieces' SHA-1 as hex, or null when the list gives no valid sha1 (nothing to check)
async function sha1Of(pieces, sha1) {
  if (!sha1 || !/^[0-9a-f]{40}$/i.test(sha1)) return null;
  const h = new Sha1();
  for (const piece of pieces) {
    const bytes = new Uint8Array(await piece.arrayBuffer());
    for (let at = 0; at < bytes.byteLength; at += 1 << 20) {   // about 5 ms each, so the engine's reads are not held up
      h.update(bytes.subarray(at, Math.min(bytes.byteLength, at + (1 << 20))));
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }
  return h.hex();
}
class Sha1 {
  constructor() {
    this.h = new Int32Array([0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476, 0xC3D2E1F0]);
    this.w = new Int32Array(80);
    this.tail = new Uint8Array(64);
    this.tailBytes = 0;
    this.bytes = 0;
  }
  block(v, at) {
    const w = this.w, h = this.h;
    for (let i = 0, j = at; i < 16; i++, j += 4) w[i] = (v[j] << 24) | (v[j + 1] << 16) | (v[j + 2] << 8) | v[j + 3];
    for (let i = 16; i < 80; i++) { const x = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]; w[i] = (x << 1) | (x >>> 31); }
    let a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], t = 0, i = 0;
    for (; i < 20; i++) { t = (((a << 5) | (a >>> 27)) + ((b & c) | (~b & d)) + 0x5A827999 + e + w[i]) | 0; e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t; }
    for (; i < 40; i++) { t = (((a << 5) | (a >>> 27)) + (b ^ c ^ d) + 0x6ED9EBA1 + e + w[i]) | 0; e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t; }
    for (; i < 60; i++) { t = (((a << 5) | (a >>> 27)) + ((b & c) | (b & d) | (c & d)) + 0x8F1BBCDC + e + w[i]) | 0; e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t; }
    for (; i < 80; i++) { t = (((a << 5) | (a >>> 27)) + (b ^ c ^ d) + 0xCA62C1D6 + e + w[i]) | 0; e = d; d = c; c = (b << 30) | (b >>> 2); b = a; a = t; }
    h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e;
  }
  update(data) {
    this.bytes += data.byteLength;
    let at = 0;
    if (this.tailBytes) {
      const take = Math.min(64 - this.tailBytes, data.byteLength);
      this.tail.set(data.subarray(0, take), this.tailBytes);
      this.tailBytes += take;
      at = take;
      if (this.tailBytes < 64) return;
      this.block(this.tail, 0);
      this.tailBytes = 0;
    }
    for (; at + 64 <= data.byteLength; at += 64) this.block(data, at);
    this.tail.set(data.subarray(at), 0);
    this.tailBytes = data.byteLength - at;
  }
  hex() {
    const bits = this.bytes * 8;
    const pad = new Uint8Array(((this.tailBytes + 8) >> 6) * 64 + 64 - this.tailBytes);
    pad[0] = 0x80;
    const v = new DataView(pad.buffer);
    v.setUint32(pad.length - 8, Math.floor(bits / 0x100000000));
    v.setUint32(pad.length - 4, bits >>> 0);
    this.update(pad);
    return [...this.h].map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
}

// a file over a host's per-file limit (Cloudflare Pages: 25 MiB) is listed with its parts (by the stage tool);
// fetch them in order as one body. Such a file needs this worker: without it (?sw=0) the fetch backend asks for the whole URL
// (load: the whole-file load these fetches are for, whose stop aborts them; null for a code check outside a load, uncachedCode)
async function fetchWhole(key, entry, url, load = loads.get(key)) {
  const stoppable = (init) => (load && load.abort ? { ...init, signal: load.abort.signal } : init);
  if (!entry.parts && entry.body) return fetchPieces(key, entry, url);
  // (the game's module through the HTTP cache, so the browser keeps its copy from this one download: viaHttpCache)
  const mode = viaHttpCache(url, entry) ? 'force-cache' : 'no-store';
  if (!entry.parts) return fetch(key, stoppable(lowPriority.has(key) ? { cache: mode, priority: 'low' } : { cache: mode }));
  const scope = self.registration.scope;
  const bodies = [];
  for (const part of entry.parts) {
    const response = await fetch(new URL(part.url, scope).href + '?v=' + part.sha1, stoppable({ cache: 'no-store' }));
    if (!response.ok) return response;
    bodies.push(response.body);
  }
  const stream = new ReadableStream({
    async pull(controller) {
      while (bodies.length) {
        const reader = bodies[0].getReader();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          controller.enqueue(value);
        }
        bodies.shift();
      }
      controller.close();
    },
  });
  return new Response(stream, { status: 200 });
}


// A container staged as pieces (wasm-cache.json "head", "body", "tail") is its head, body and tail in a row; the head and tail
// are the ones the prefetch loaded ahead of the data. Like them, the body answers no read until its size and sha1 match the list:
// its chunks are kept as they arrive and hashed as they arrive (Sha1; no copy into one buffer, as a start-up container can
// be hundreds of MB on a phone), and handed on after the head only once the whole body checks out. The load's response is
// returned at once and its stream waits for the pieces, so a read of a range not yet in goes to the network meanwhile (as for
// any byte not yet in). One rule for failures: the first piece failure ends every wait on the other pieces (the head, tail and
// body requests run side by side and none is waited for once one has failed; the body request is stopped) and loads the whole
// file instead, from its first byte (the stage keeps it); it also ends the waits of reads on a head or tail (loadEnded), which
// then take their bytes from that whole-file load. A failure is: a layout that does not add up, a head or tail that is not
// usable, a body request that fails or has no body, a body stream that breaks after its headers, a size or sha1 that differs
async function fetchPieces(key, entry, url) {
  const init = signalled(key, lowPriority.has(key) ? { cache: 'no-store', priority: 'low' } : { cache: 'no-store' });
  const headSize = entry.head ? entry.head.size : 0;
  const bodySize = (entry.tail ? entry.tail.offset : entry.size) - headSize;
  const whole = (why) => {
    endLoad(key);   // reads waiting on a head or tail take the whole file's bytes from here on
    post({ type: 'log', text: `SW PIECES ${url.split('/').pop()}: a piece failed (${why}), loading the whole file` });
    return fetch(key, init);
  };
  const layout = piecedLayoutProblem(entry);   // the same check as the prefetch's and the read path's
  if (layout !== null) return whole(`the list's layout: ${layout}`);
  const bodyUrl = new URL(entry.body.url, self.registration.scope).href + '?v=' + entry.body.sha1;
  const abort = typeof AbortController === 'function' ? new AbortController() : null;
  // (a stop aborts the body too, also one that came before this request)
  if (abort && init.signal) { if (init.signal.aborted) abort.abort(); else init.signal.addEventListener('abort', () => abort.abort(), { once: true }); }
  const body = fetch(bodyUrl, abort ? { ...init, signal: abort.signal } : init).catch(() => null);
  let reader = null;        // the body's stream
  let wholeReader = null;   // the whole file's stream, once a piece failure has fallen back to it
  let cancelled = false;
  const dropBody = () => {   // the body is not needed: stop its request, or its stream once the response is in
    if (abort) abort.abort();
    if (reader) reader.cancel().catch(() => {});
    body.then((r) => { if (r && r.body && !r.body.locked) r.body.cancel().catch(() => {}); });
  };
  // The first failure (any piece) settles `failed`, which every wait below races
  let failure = null;
  let settle = null;
  const failed = new Promise((resolve) => { settle = resolve; });
  const fail = (why) => { if (!failure) { failure = why; settle(); } };
  const usable = (which, piece) => !!piece && (which === 'head' ? piece.bytes.byteLength === headSize : piece.offset + piece.bytes.byteLength === entry.size);
  const pieces = Promise.all(['head', 'tail'].map((which) => (entry[which]
    ? loadPiece(url, entry, which).then((piece) => { if (!usable(which, piece)) fail('the ' + which); return piece; })
    : null)));
  // The body, read and hashed from the start, side by side with the head and tail
  const chunks = [];
  const bodyRead = (async () => {
    const response = await body;
    if (failure) return;
    if (!response || !response.ok) { fail(response ? 'body HTTP ' + response.status : 'body request'); return; }
    if (!response.body) { fail('the body response has no body'); return; }
    reader = response.body.getReader();
    const listed = entry.body.sha1.toLowerCase();   // a valid sha1 (the layout check above)
    const hash = listed ? new Sha1() : null;
    let got = 0;
    let reported = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (failure) return;
        if (done) break;
        if (got + value.byteLength > bodySize) { fail(`the body is longer than the list's ${bodySize} bytes`); return; }
        chunks.push(value);
        if (hash) hash.update(value);
        got += value.byteLength;
        if (got - reported >= (1 << 20)) { reported = got; report(url, headSize + got, false); }   // the page's progress bar
      }
      if (got !== bodySize) fail(`the body has ${got} bytes, the list says ${bodySize}`);
      else if (hash && hash.hex() !== listed) fail('the body does not match its sha1');
    } catch (e) {
      fail(`the body broke off after ${got} bytes: ${e}`);
    }
  })();
  // The head, the body's chunks once they check out, then the tail; nothing is handed on before the check
  const checked = async (controller) => {
    // once the body is in, a head or tail still out gets PIECE_STALL_MS more; then it counts as failed and the file loads whole
    bodyRead.then(() => {
      if (failure) return;
      const timer = setTimeout(() => fail('a piece did not arrive in time'), PIECE_STALL_MS);
      pieces.then(() => clearTimeout(timer));
      failed.then(() => clearTimeout(timer));
    });
    const both = await Promise.race([Promise.all([pieces, bodyRead]), failed.then(() => null)]);
    if (cancelled) return;
    if (!failure && both) {
      const [head, tail] = both[0];
      if (head) controller.enqueue(head.bytes.slice());
      for (const chunk of chunks) controller.enqueue(chunk);
      chunks.length = 0;
      if (tail) controller.enqueue(tail.bytes.slice());
      controller.close();
      endLoad(key);
      return;
    }
    chunks.length = 0;
    dropBody();
    const fallback = await whole(failure).catch(() => null);
    if (!fallback || !fallback.ok || !fallback.body) {
      const error = new Error(`${failure}; the whole file failed too (${fallback ? 'HTTP ' + fallback.status : 'no response'})`);
      error.http = !!fallback;   // the host answered (an HTTP error): no network break, so no retry on the next page load
      controller.error(error);
      return;
    }
    wholeReader = fallback.body.getReader();
  };
  return new Response(new ReadableStream({
    async pull(controller) {
      if (!wholeReader) {
        await checked(controller);
        if (!wholeReader) return;
      }
      const { done, value } = await wholeReader.read();
      if (done) controller.close();
      else controller.enqueue(value);
    },
    cancel(reason) {
      cancelled = true;
      fail('the load was cancelled');
      if (wholeReader) return wholeReader.cancel(reason);
      dropBody();
      return undefined;
    },
  }), { status: 200 });
}

function headers(type, extra) {
  const h = new Headers(extra || {});
  h.set('Content-Type', type || 'application/octet-stream');
  h.set('Cross-Origin-Embedder-Policy', 'require-corp');
  h.set('Cross-Origin-Resource-Policy', 'cross-origin');
  if (ISOLATE) h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Accept-Ranges', 'bytes');
  h.set('X-UE-Cache', '1');  // served by sw.js (diagnostics)
  return h;
}

function typeOf(url) {
  if (url.endsWith('.wasm')) return 'application/wasm';
  if (url.endsWith('.js')) return 'text/javascript';
  return 'application/octet-stream';
}

// Progress and diagnostics to the page (index.html's loading bar; its console shows SW lines)
function post(message) {
  self.clients.matchAll({ type: 'window' }).then((clients) => {
    for (const client of clients) client.postMessage(message);
  });
}
function report(url, loaded, cached) { post({ type: 'progress', url, loaded, cached }); }
// A file whose whole-file load failed is read from the network for the rest of this worker's life (no retry loop)
const failed = new Set();
// ... except a load the network broke (the host or the connection went away: fetch rejected, or the body stopped with a read
// error), which the next page load tries again once (retryBroken). UE-411927: a reload in the same session still found the
// .wasm failed in this worker, so the page's early compile read it whole from the network while the prefetch's fill loaded it
// again (two whole .br GETs within 2 ms). Now the reload's reads join that one fill
const broken = new Set();
function retryBroken() {
  if (!broken.size) return;
  post({ type: 'log', text: `SW RETRY ${broken.size} load(s) the network broke: ${[...broken].map((key) => key.split('?')[0].split('/').pop()).join(', ')}` });
  for (const key of broken) failed.delete(key);
  broken.clear();
}
function problem(key, text, network = false, file = null) {
  failed.add(key);
  if (network) broken.add(key);
  else broken.delete(key);   // (the latest failure decides: one that is not the network's is not tried again)
  errors.push(key + ': ' + text);
  post({ type: 'log', text: 'SW ERROR ' + key + ': ' + text });
  // (file: kept for the log line's caller; a page is told by its reads' answers, fileAnswered, not by a fill's failure: a fill
  // whose staged part failed, or one the read's network fallback then serves whole, is no missing file of the page)
}
// A listed file the host does not have (HTTP 4xx or 5xx) or has cut short (fewer bytes than the list says): the page's stop card
// names it (wasm-play.js 'file-problem'), whatever the engine fails with later (UE-411936: a missing .ucas ended as "The game
// ended with code 1.", a missing global shader file as "native code called abort()"). Once per file and reading client (a
// page's engine reads from its own Workers): a page that loads after the report (a reload: the file is failed, so its reads go
// to the network) gets it from its own reads' answers (fileAnswered). path: the file's URL below this worker's scope, as the
// stage holds it
const fileProblems = new Set();   // page|url?v=sha1|status|got posted, and url?v=sha1|status|got logged
// clients: the ids whose reads got the answer (a page, or one of its engine's Workers): only their pages are told (another tab,
// of this build or another, is not stopped by this page's file). The promise is the delivery's: the read's event holds it
function fileProblem(url, { status = 0, expected = 0, got = -1, sha1 = '' } = {}, clients = []) {
  const scope = self.registration.scope;
  const report = { type: 'file-problem', url, path: url.startsWith(scope) ? url.slice(scope.length) : url, status, expected, got };
  const what = [url + '?v=' + sha1, status, got].join('|');
  const bytes = `${got >= 0 ? got : '?'} of ${expected} bytes`;
  if (!fileProblems.has(what)) post({ type: 'log', text: `SW FILE_PROBLEM ${report.path}: ` + (status === 416 ? 'HTTP 416, ' + bytes : status >= 400 ? 'HTTP ' + status : bytes) });
  fileProblems.add(what);
  // each reader's page: a page itself, or the page an engine Worker is matched to (manifestFor matches it to the newest live
  // page); a reader whose page is unknown is told itself (a Worker's message reaches no page, and no other tab is told)
  return Promise.all(clients.filter(Boolean).map(async (id) => {
    if (!bound.has(id) && !workerPage.has(id)) await manifestFor(id).catch(() => null);
    const page = bound.has(id) ? id : workerPage.get(id) || id;
    if (fileProblems.has(page + '|' + what)) return;
    fileProblems.add(page + '|' + what);
    const client = await self.clients.get(page).catch(() => null);
    if (client) client.postMessage(report);
  }));
}
// A listed file's answer from the network: an error status (a 416: rangeRefused) or a whole or ranged answer whose length is
// not the list's size is reported (fileProblem); an encoded body's length says nothing about its size
function fileAnswered(url, entry, response, client, range) {
  if (!response || !entry) return null;
  if (response.status === 416) return rangeRefused(url, entry, response, client, range);
  if (response.status >= 400) return fileProblem(url, { status: response.status, expected: entry.size || 0, sha1: entry.sha1 }, [client]);
  // (from this worker, or encoded; and a file the list gives no size cannot be short)
  if (!entry.size || response.headers.get('X-UE-Cache') || response.headers.get('Content-Encoding')) return null;
  const total = response.status === 206 ? /\/(\d+)$/.exec(response.headers.get('Content-Range') || '') : null;
  const length = response.status === 200 ? Number(response.headers.get('Content-Length') || NaN) : NaN;
  const got = total ? Number(total[1]) : length;
  return Number.isFinite(got) && got < entry.size ? fileProblem(url, { status: response.status, expected: entry.size, got, sha1: entry.sha1 }, [client]) : null;
}

// A 416 for a listed file's read (range: the read's Range header). A range that starts inside the list's size is one the host's
// copy is too short for: the file is cut short, reported as a short file (got: the size its Content-Range: bytes */<size> gives,
// else unknown). One that starts at or past the list's size is this page's own read past the file's end: a console line, no
// report (the worker's own 416 too, slice). The worker's own answers and encoded ones say nothing about the host's file
function rangeRefused(url, entry, response, client, range) {
  if (response.headers.get('Content-Encoding')) return null;
  const start = /^bytes=(\d+)-/.exec(range || '');
  if (start && Number(start[1]) < entry.size) {
    if (response.headers.get('X-UE-Cache')) return null;
    const total = /^bytes \*\/(\d+)$/.exec((response.headers.get('Content-Range') || '').trim());
    return fileProblem(url, { status: 416, expected: entry.size, got: total ? Number(total[1]) : -1, sha1: entry.sha1 }, [client]);
  }
  const scope = self.registration.scope;
  post({ type: 'log', text: `SW RANGE_PAST_END ${url.startsWith(scope) ? url.slice(scope.length) : url} ${range || '(no range)'}: HTTP 416, the list says ${entry.size} bytes (not reported)` });
  return null;
}
// A body that differs from wasm-cache.json (UE-411539: the page booted on it with READY and only a worker line showed it).
// The game's code (its script and module, isCode) is hashed as it arrives, so the outcome is known with its last byte; a body
// that differs (size or sha1) is fetched once more with cache: 'reload' (a stale HTTP cache or CDN edge copy), and one that
// still differs is never handed to a page: the module's read errors at its end (no WebAssembly.Module from those bytes), every
// later read of the file is refused (HTTP 502, refuse) and every page is told ('mismatch'), which stops with its error card. A
// data file that differs is read from the network as before (nothing is stored) and every page is told once, which warns the
// player and keeps loading. Not a security boundary (whoever controls the host controls the list too); the sha1 is over the
// decoded body, as UAT hashes the staged file, so a host's Content-Encoding (Brotli) is no mismatch
const isCode = (url) => /\/Binaries\/Wasm\/[^/]+\.(?:js|wasm)$/.test(url);
const mismatches = new Map();   // mismatchKey -> its 'mismatch' message {type, kind: 'code'|'data', url, size, sha1, got: {size, sha1}}
// one record per listed size: two lists can name the same url and sha1 with different sizes, and each page counts only its own
const mismatchKey = (key, size) => key + '#' + (size || 0);
const told = new Set();         // '<window client id> <key>': each page is told of each mismatch once
function mismatch(key, kind, url, entry, got) {
  const mkey = mismatchKey(key, entry.size);
  if (mismatches.has(mkey)) return;
  mismatches.set(mkey, { type: 'mismatch', kind, url, size: entry.size, sha1: entry.sha1, got });
  errors.push(key + ': ' + kind + ' mismatch, ' + got.size + ' bytes sha1 ' + got.sha1);
  tellMismatch(mkey);
}
function tellMismatch(key) {
  const message = mismatches.get(key);
  if (!message) return;
  self.clients.matchAll({ type: 'window' }).then((clients) => {
    for (const client of clients) {
      const id = (client.id || '') + ' ' + key;
      if (told.has(id)) continue;
      told.add(id);
      client.postMessage(message);
    }
  }).catch(() => {});
}
// the answer to every read of a code file that still differed after its second fetch: the page names the file from the header
function refuse(key, entry) {
  const mkey = mismatchKey(key, entry && entry.size);
  tellMismatch(mkey);
  const m = mismatches.get(mkey);
  return new Response('This file differs from wasm-cache.json: ' + JSON.stringify(m), { status: 502, statusText: 'Differs from wasm-cache.json',
    headers: headers('text/plain', { 'X-UE-Mismatch': JSON.stringify(m) }) });
}
const codeMismatch = (key, entry) => {
  const m = mismatches.get(mismatchKey(key, entry && entry.size));
  return !!m && m.kind === 'code' && (!entry || !entry.size || !m.size || m.size === entry.size);
};
const differs = (got, entry) => (!!entry.size && got.size !== entry.size) || got.sha1 !== String(entry.sha1).toLowerCase();
// The SHA-1 of a download's chunks as they arrive (progress.parts), HASH_SLICE_BYTES per task: hashed inside the read loop, Lyra's
// 117 MB module held up this worker's other answers (the game script's came 0.7 s later, the module's own transfer took 0.5 s
// instead of 0.3 s on a local host). null when the download fails
const HASH_SLICE_BYTES = 2 * 1024 * 1024;
async function hashAlong(progress, hasher) {
  let next = 0;
  let slice = 0;
  for (;;) {
    while (next >= progress.parts.length && !progress.done) await new Promise((wake) => progress.wake.push(wake));
    if (progress.failed) return null;
    if (next >= progress.parts.length) return hasher.hex();
    const part = progress.parts[next++];
    hasher.update(part);
    slice += part.byteLength;
    if (slice >= HASH_SLICE_BYTES) { slice = 0; await new Promise((resolve) => setTimeout(resolve, 0)); }
  }
}
// A whole body of a file, hashed as it arrives: {parts, got: {size, sha1}}, got null when the fetch failed (logged)
// (hashOwner: the whole-file load whose own second fetch of its code body this call is, set by refetchCode just before it calls,
// or the check outside a load (uncachedCode) this fetch is for, set by uncachedCode; a stop of that load or check aborts the
// fetch, which then gives no verdict. Any other call is no load's and is never aborted)
let hashOwner = null;
const refetchOwners = new WeakMap();   // the first body's {size, sha1} -> the load it came from (fill)
async function fetchHashed(key, url, entry, cacheMode) {
  const name = url.split('/').pop();
  const which = cacheMode === 'reload' ? 'the second fetch' : 'the fetch';
  const tag = cacheMode === 'reload' ? 'SW MISMATCH' : 'SW UNCACHED_CODE';
  const parts = [];
  let got = null;
  // (the second fetch of a load's own code body, or a check outside a load (uncachedCode): that load's or check's stop aborts it,
  // and that gives no verdict; the check's reads then get none either, since only stopped pages wait for them)
  const load = hashOwner;
  hashOwner = null;   // (read at once: only the call refetchCode makes right after setting it gets it)
  try {
    const response = entry.parts ? await fetchWhole(key, entry, url, load)
      : await fetch(key, load && load.abort ? { cache: cacheMode, signal: load.abort.signal } : { cache: cacheMode });
    if (response.ok && response.body) {
      const hasher = new Sha1();
      let size = 0;
      const reader = response.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        hasher.update(value);
        size += value.byteLength;
      }
      got = { size, sha1: hasher.hex() };
    } else {
      post({ type: 'log', text: `${tag} ${name}: ${which} answered HTTP ${response.status}` });
    }
  } catch (e) {
    // (a stop's abort is no failure: the caller logs it as stopped)
    if (!loadAborted(load)) post({ type: 'log', text: `${tag} ${name}: ${which} failed: ${e}` });
  }
  return { parts, got, aborted: !got && loadAborted(load) };
}
// The second fetch of a code file that differed: its bytes answer this worker's reads when they match (held in memory; stored on
// a later visit's load), else the file is refused from now on
async function refetchCode(key, url, entry, first) {
  const name = url.split('/').pop();
  post({ type: 'log', text: `SW MISMATCH ${name}: ${first.size} bytes sha1 ${first.sha1}, the list says ${entry.size} bytes sha1 ${entry.sha1}; fetching it again (cache: reload)` });
  hashOwner = refetchOwners.get(first) || null;
  const { parts, got, aborted } = await fetchHashed(key, url, entry, 'reload');
  if (got && !differs(got, entry)) {
    post({ type: 'log', text: `SW REFETCHED ${name}: the second fetch matches the list (read from memory on this visit, stored on a later one)` });
    blobs.set(key, memoryFile(parts, got.size, null));
    report(url, got.size, false);
    return new Response(null);
  }
  parts.length = 0;
  if (aborted) {   // a stop cut the second fetch off (stopLoads): no verdict, a later load fetches the file again
    post({ type: 'log', text: `SW STOPPED ${name}: its second fetch was aborted, no verdict` });
    return null;
  }
  failed.delete(key);
  const shown = got || first;
  post({ type: 'log', text: `SW MISMATCH_CODE ${url}: ${shown.size} bytes sha1 ${shown.sha1}, the list says ${entry.size} bytes sha1 ${entry.sha1}; not run (its reads are refused)` });
  mismatch(key, 'code', url, entry, shown);
  return null;
}

// A code file this worker can't store (no room, a store that failed, over MAX_CACHED_FILE_BYTES) loads once into memory, hashed,
// so no read is answered before its verdict: a match answers this visit's reads from memory (blobs), a mismatch goes the way
// of a stored file's (refetchCode). false for a data file, one with no sha1 listed or over the limit: read from the network
// UE-414784: the check is a load of the pages whose reads wait for it (page: the read's, '' for a client that never stops), and a
// stop aborts it once only stopped pages wait (stopLoads): it then answers 'stopped' (no verdict, nothing kept), and the reads
// waiting for it are cut off (the fetch handler's unstored). It downloaded a 41.5 MB module after the card: the page's early
// module read that its stop cut off came here, and nothing could stop it. A read after an aborted check starts a new one
const uncachedLoads = new Map();   // url?v=sha1 -> {abort, pages, promise}
function uncachedCode(key, url, entry, page = '') {
  if (!isCode(url) || !/^[0-9a-f]{40}$/i.test(entry.sha1 || '') || entry.size > MAX_CACHED_FILE_BYTES) return Promise.resolve(false);
  if (blobs.has(key)) return Promise.resolve(true);
  const running = uncachedLoads.get(key);
  if (running && !loadAborted(running)) { running.pages.add(page || ''); return running.promise; }
  // (once the aborted check has ended; not for a page that stopped meanwhile: a new check would download the module for no reader)
  if (running) return running.promise.then(() => (page && stoppedPages.has(page) ? 'stopped' : uncachedCode(key, url, entry, page)));
  const check = { abort: typeof AbortController === 'function' ? new AbortController() : null, pages: new Set([page || '']), promise: null };
  check.promise = (async () => {
    hashOwner = check;   // (its fetch is this check's: a stop aborts it, fetchHashed)
    const first = await fetchHashed(key, url, entry, 'default');
    if (first.aborted) { first.parts.length = 0; return 'stopped'; }
    if (first.got && !differs(first.got, entry)) {
      blobs.set(key, memoryFile(first.parts, first.got.size, null));
      report(url, first.got.size, false);
      return true;
    }
    if (!first.got) return false;   // the download failed: no verdict, the read goes to the network as before
    refetchOwners.set(first.got, check);   // (its second fetch is this check's too)
    await refetchCode(key, url, entry, first.got);
    return blobs.has(key) ? true : loadAborted(check) ? 'stopped' : false;
  })().finally(() => { if (uncachedLoads.get(key) === check) uncachedLoads.delete(key); });
  uncachedLoads.set(key, check);
  return check.promise;
}

// a cached file is stored as pieces <key>&part=<i> and an index <key>&parts ({parts, size}); an entry stored whole by
// an older worker (<key>) is still read
// Resumable fills: pieces are exactly CACHE_PART_BYTES (the last one shorter), so a fill cut off by the end of
// a visit resumes at its first missing piece with a ranged GET
const CACHE_PART_BYTES = 8 * 1024 * 1024;
const baseKey = (url) => url.replace(/&(?:parts|part=\d+|bytes=\d+-\d+|skipped|brotli)$/, '');
// The whole pieces 0..n-1 of a file that a previous visit stored before it ended (no index), in order
async function storedPieces(cache, key) {
  const pieces = [];
  for (;;) {
    const piece = await cache.match(key + '&part=' + pieces.length);
    if (!piece) return pieces;
    const blob = await piece.blob();
    if (blob.size !== CACHE_PART_BYTES) return pieces;
    pieces.push(blob);
  }
}
function cachedResponse(cache, key) {
  return biteGzip.cacheRead(key, () => biteReadStored(cache, key));
}
async function biteReadStored(cache, key) {
  const whole = await cache.match(key);
  if (whole) return whole;
  const index = await cache.match(key + '&parts');
  if (!index) return null;
  try {
    const { parts, size } = await index.json();
    const pieces = [];
    for (let i = 0; i < parts; i++) {
      const piece = await cache.match(key + '&part=' + i);
      if (!piece) return null;
      pieces.push(await piece.blob());   // disk-backed: no copy into memory
    }
    const blob = new Blob(pieces);
    return size && blob.size !== size ? null : biteGzip.ios ? blob : new Response(blob);
  } catch (e) {
    return null;
  }
}
// (a "/<Project>//Content/Paks/..." URL showed next to the normal one) a listed file always goes to the network by its
// collapsed URL (the fetch backend asks for <dir>//<name>), so a host and the browser cache see one URL per file, and by its
// versioned one (<url>?v=<sha1>, the cache key its whole-file load asks for): a read that falls back to the network never asks
// for the bare URL, which a newer deployment may answer with its own bytes
const toNetwork = (url, range) => fetch(url, range ? { headers: { Range: range } } : {});

// (a warm boot still read pakchunk1's mount ranges from the network) a range read of a file that is not in
// the cache yet is stored as <key>&bytes=a-b, and a later range inside a stored one is answered from it
const storedRanges = new Map();   // key -> promise of [[a, b], ...]
function rangesOf(cache, key) {
  if (!storedRanges.has(key)) {
    storedRanges.set(key, indexStore().then((index) => (index ? index.ranges.get(key) || index.ranges.set(key, []).get(key)
      : cache.keys().then((requests) => requests.map((r) => /&bytes=(\d+)-(\d+)$/.exec(r.url))
        .filter((m) => m && baseKey(m.input) === key).map((m) => [Number(m[1]), Number(m[2])])))).catch(() => []));
  }
  return storedRanges.get(key);
}
// Measured: Cache Storage runs one cache's operations in order, so a match() or keys() issued while a
// cold visit's fills store their pieces (about 80 puts of 8 MiB) waits for every put queued ahead of it: the engine's first
// pak mount (pakchunk2's 2 KB .pak and its late .ucas) waited 3.5 s for pakchunk0's writes, all of it inside
// engine_preinit. What the cache holds is read once, with one keys() before this worker queues a write; the read path asks
// Cache Storage only for a file this index says is stored, and answers the rest from the worker's own state (a fill in
// flight, its Blob) or the network
let storeIndex = null;
function indexStore() {
  if (!storeIndex) {
    storeIndex = openStore().then((cache) => cache.keys()).then((requests) => {
      const stored = new Set();    // keys with a whole entry or a piece index (&parts)
      const pieces = new Set();    // keys with at least one stored piece (a fill an earlier visit cut off)
      const ranges = new Map();    // key -> [[a, b], ...] of stored late-chunk ranges
      for (const request of requests) {
        if (request.url.startsWith(INTERNAL)) continue;
        const key = baseKey(request.url);
        const bytes = /&bytes=(\d+)-(\d+)$/.exec(request.url);
        if (bytes) (ranges.get(key) || ranges.set(key, []).get(key)).push([Number(bytes[1]), Number(bytes[2])]);
        else if (/&part=\d+$/.test(request.url)) pieces.add(key);
        else if (!/&(?:skipped|brotli)$/.test(request.url)) stored.add(key);   // (a resume decision's marks are no stored file)
      }
      return { stored, pieces, ranges };
    }).catch(() => null);   // no index: every read asks Cache Storage, as before
  }
  return storeIndex;
}
// false only when the index says Cache Storage has nothing of this file
async function mayBeStored(key) {
  const index = await indexStore();
  return !index || index.stored.has(key) || index.pieces.has(key);
}
function indexStored(key, stored) {
  indexStore().then((index) => {
    if (!index) return;
    if (stored) { index.stored.add(key); return; }
    index.stored.delete(key);
    index.pieces.delete(key);
    index.ranges.delete(key);
    storedRanges.delete(key);
  }).catch(() => {});
}
// At most PUTS_IN_FLIGHT piece writes wait in Cache Storage at once (the others wait here; their bytes are in memory either
// way), so a read that does ask Cache Storage queues behind two pieces, not behind every piece of a cold visit. A piece's
// Blob is made only when its write starts (makeBody): Chrome keeps at most about 500 MiB of Blobs in memory and pages the
// rest to disk only as fast as it can write; Blobs made faster than that come out broken (measured on a page making
// 8 MiB Blobs at 1.3 GB/s: every one past 496 MiB unreadable; at 170 MB/s none), and a cold visit on a fast link made them
// at about 1 GB/s: NotReadableError (CACHE_PUT_FAILED, READ_FAILED) and "Unexpected internal error" (STORE_BROKEN)
const PUTS_IN_FLIGHT = 2;
let putsRunning = 0;
const putsWaiting = [];
// Work for when no write is running or waiting: reads move to a stored file's disk-backed Blob only then, since reading it
// competes with the writes still going on (the engine's 39 reads of the global shader archive during
// engine_preinit took 0.6 s longer from the stored copy while pakchunk0's 266 MB were being written)
const whenIdle = [];
function afterWrites(work) {
  if (!putsRunning && !putsWaiting.length) work();
  else whenIdle.push(work);
}
// (load: the whole-file load the write belongs to: once a stop has aborted it, its writes still waiting are not made)
function queuedPut(cache, key, makeBody, load = null) {
  return new Promise((resolve, reject) => {
    const run = () => {
      ++putsRunning;
      Promise.resolve().then(() => {
        if (loadAborted(load)) throw new Error('stopped: not stored (stopLoads)');
        return cache.put(key, new Response(makeBody()));
      }).then(resolve, reject).finally(() => {
        --putsRunning;
        if (putsWaiting.length) putsWaiting.shift()();
        else if (!putsRunning) for (const work of whenIdle.splice(0)) work();
      });
    };
    if (putsRunning < PUTS_IN_FLIGHT) run();
    else putsWaiting.push(run);
  });
}
// (store: whether the answer may be stored, asked once it is in: not for a read of a page that has stopped)
async function rangeNetwork(cache, key, url, range, entry, store = () => true) {
  const match = /^bytes=(\d+)-(\d*)$/.exec(range || '');
  if (!match || !entry.size) return toNetwork(key, range);
  const first = Number(match[1]);
  const last = match[2] === '' ? entry.size - 1 : Math.min(Number(match[2]), entry.size - 1);
  const held = (await rangesOf(cache, key)).find(([a, z]) => a <= first && last <= z);
  if (held) {
    const stored = await cache.match(key + '&bytes=' + held[0] + '-' + held[1]);
    if (stored) {
      const blob = await stored.blob();
      post({ type: 'log', text: 'SW RANGE_CACHED ' + url.split('/').pop() + ' ' + range });
      return new Response(blob.slice(first - held[0], last + 1 - held[0]), { status: 206, headers: headers(typeOf(url), {
        'Content-Range': 'bytes ' + first + '-' + last + '/' + entry.size, 'Content-Length': String(last - first + 1) }) });
    }
  }
  const response = await toNetwork(key, range);
  const got = response.status === 206 ? /^bytes (\d+)-(\d+)\//.exec(response.headers.get('Content-Range') || '') : null;
  if (got && isLate(entry) && store()) {   // only the late containers: a boot file is stored whole by its fill
    const a = Number(got[1]);
    const z = Number(got[2]);
    response.clone().blob()
      .then((body) => { if (!store()) throw new Error('stopped: not stored (stopLoads)'); return cache.put(key + '&bytes=' + a + '-' + z, new Response(body)); })
      .then(async () => { if (!store()) { await cache.delete(key + '&bytes=' + a + '-' + z); throw new Error('stopped: not stored (stopLoads)'); } })
      .then(() => rangesOf(cache, key)).then((list) => list.push([a, z])).catch(() => {});
  }
  return response;
}
const deleting = new Map();   // url?v=sha1 -> its deletion under way (a load's settled waits for it)
function deleteCached(cache, key) {
  indexStored(key, false);
  const done = Promise.resolve(deleting.get(key)).catch(() => {}).then(async () => {
    for (const request of await cache.keys()) { if (baseKey(request.url) === key) await cache.delete(request); }
  });
  const tracked = done.catch(() => {}).then(() => { if (deleting.get(key) === tracked) deleting.delete(key); });
  deleting.set(key, tracked);
  return done;
}

// A downloaded file whose Cache Storage copy is not complete yet: reads are answered from the fetched chunks themselves, so
// the worker holds no second copy of the file as a Blob (see queuedPut)
function memoryFile(parts, size, module) {
  const each = (first, last, use) => {
    let offset = 0;
    for (const part of parts) {
      const end = offset + part.byteLength;
      if (end > first && offset <= last) use(part.subarray(Math.max(0, first - offset), Math.min(part.byteLength, last + 1 - offset)));
      if (end > last) break;
      offset = end;
    }
  };
  // release(): the file is stored and reads have moved to its disk-backed Blob, so the download's buffers are detached at once
  // instead of when this worker's GC gets to them (Lyra cold visits: the 258 MB wasm's and 192 MB pakchunk0's chunks were
  // still alive at READY in some visits and not in others). Nothing handed out shares them: copy() copies, and stream()
  // hands out a copy of one piece per pull; a whole-file stream still open when the file is released detaches them at its end.
  // The game's module (module: its moduleReads state) is the exception: its one whole read, the page's compile, gets the chunks
  // themselves (moduleStream), and they are detached only once every page that read them says its module is compiled
  // ('module-compiled')
  let streams = 0;
  let released = false;
  const drop = () => {
    if (module && module.open) return;   // a module stream still hands out these chunks: dropped at its end
    const buffers = [...new Set(parts.map((part) => part.buffer))];
    parts.length = 0;
    if (module && moduleHeld(module)) { module.detach.push(...buffers); return; }   // a page may still read them
    for (const buffer of buffers) {
      try { buffer.transfer(0); } catch (e) { /* no ArrayBuffer.prototype.transfer: left to the GC */ }
    }
  };
  if (module) module.drop = () => { if (released && !streams) drop(); };
  return {
    memory: true,
    size,
    copy(first, last) {
      const out = new Uint8Array(last - first + 1);
      let at = 0;
      each(first, last, (piece) => { out.set(piece, at); at += piece.byteLength; });
      return out;
    },
    stream(client) {
      const pieces = [];
      each(0, size - 1, (piece) => pieces.push(piece));
      if (module) return moduleStream(module, { parts: pieces, done: true, wake: [] }, client);
      let next = 0;
      let open = true;
      ++streams;
      const end = () => { if (open) { open = false; if (--streams === 0 && released) drop(); } };
      return new ReadableStream({
        pull(controller) {
          if (next < pieces.length) controller.enqueue(pieces[next++].slice());
          if (next >= pieces.length) { controller.close(); end(); }
        },
        cancel() { end(); },
      });
    },
    release() {
      released = true;
      if (!streams) drop();
    },
  };
}

// The game's module: the page compiles it from one whole-file read (wasm-loader.js compileStreaming), and nothing reads it
// again once it is compiled (the pthread Workers get the compiled module by postMessage). Its download is kept as one copy only,
// and for as short as the page and the cache writes need it (measured, Lyra's 168 MB module on a cold visit):
// - a read while it downloads is answered as the bytes arrive (the compile overlaps the download; it waited for the whole
//   file), and every read gets the downloaded chunks themselves instead of a copy of each (moduleStream);
// - a download that breaks or ends short after such a read was answered errors that read (no truncated module), and the file is
//   marked failed before the read wakes, so the page's fallback (wasm-loader.js: it loads the module again and compiles it from
//   bytes) and every other read of it go to the network whole, as a failed fill's did. The read is not continued from the
//   network by range: the fill's download is the sha1-qualified URL's, a range of the plain URL can come from a newer build
//   (spliced onto this build's first bytes at the same length), and a host may apply the range to an encoded (Brotli)
//   representation, so its 206 would start at the wrong decoded byte. A broken download recovered so in Chrome: READY 8.7-8.8 s vs 8.4 s healthy;
// - the chunks are detached once every page whose read was given them posts 'module-compiled' (its WebAssembly.Module exists,
//   so V8/JSC hold their own copy), or 15 s after that page's read ended if no such message comes;
// - once every cache piece is stored (its cache.put succeeded, so its Blob was readable), reads of the module move to those
//   Blobs and the download is released (fill: moduleEarly), instead of after the pieces' sha1 check and every other file's
//   writes. A piece write that fails never releases it: the download stays the read fallback. Lyra, cold, a cloud host: the worker
//   held the module's 160 MiB from its download (1 s) to 5.1 s, now to 2.3 s; at the compile + 0.5 s the worker's
//   buffers were 327 -> 164 MiB and the renderer's Pss 852 -> 707 MiB
// url?v=sha1 (as the fills: two builds' modules are two states) -> {key, url, size, open, readers, detach, pieces, settled,
// drop, early} of the module downloading now, or held in memory, or read by a page that has not said it compiled
const moduleReads = new Map();
// A read of the module: {client, held, done}. held: it ended with the whole module, so its page may still hold the chunks it was
// given; done: its page said it compiled (or 15 s went by), or the read was cancelled
const moduleHeld = (module) => module.readers.some((reader) => reader.held && !reader.done);
function moduleStream(module, progress, client) {
  let next = 0;
  let sent = 0;        // bytes this read was given
  let open = true;     // false once the read ended or the page cancelled it: a pull still waiting then hands out nothing
  const reader = { client: client || '', held: false, done: false };
  module.readers.push(reader);
  if (!moduleReads.has(module.key)) moduleReads.set(module.key, module);   // a held download read again after its state went
  ++module.open;
  const end = (closed) => {
    if (!open) return;
    open = false;
    --module.open;
    // the reader may still hold the last chunks it was given; a page that never says it compiled (an older page, a failed
    // compile) has them detached 15 s on, long after the browser has passed them on
    if (closed && !reader.done) { reader.held = true; setTimeout(() => readerDone(module, reader), 15000); } else reader.done = true;
    if (module.drop) module.drop();
    // the early switch to the stored pieces' Blobs waited for this read (moduleEarly); once the fill's writes are over too,
    // nothing is left to switch and the pieces' Blobs are let go (moduleSettle left them for this)
    if (module.early) module.early();
    if (module.settled && !module.open) { module.pieces = null; module.early = null; }
    moduleRetire(module);
  };
  return new ReadableStream({
    async pull(controller) {
      while (open && next >= progress.parts.length && !progress.done) await new Promise((f) => progress.wake.push(f));
      if (!open) return;   // cancelled while it waited: nothing is enqueued for a page that no longer reads
      // every chunk in so far at once, instead of one per pull (about 64 KB each, 2,600 for Lyra's module)
      if (next < progress.parts.length) {
        while (next < progress.parts.length) { const part = progress.parts[next++]; sent += part.byteLength; controller.enqueue(part); }
        return;
      }
      // the bytes differ from the list (fill hashed them as they came, progress.differs): the read errors, so the compile makes no
      // module of them; the page's load of it again waits for the second fetch (refetchCode)
      if (progress.verdict) await progress.verdict;
      if (!open) return;
      if (progress.differs) {
        post({ type: 'log', text: `SW MODULE_REFUSED ${module.url.split('/').pop()}: its bytes differ from wasm-cache.json; the read errors (no module from them)` });
        controller.error(new Error('the module differs from wasm-cache.json'));
      } else if (progress.failed || (module.size && sent !== module.size)) {
        // the download broke or ended short: the read errors rather than hand the compile a truncated module; the file is failed
        // already, so the page's next load of the module goes to the network whole (see moduleReads)
        post({ type: 'log', text: `SW MODULE_FAILED ${module.url.split('/').pop()}: its download stopped at ${sent} of ${module.size} bytes${progress.failed ? ' (it failed)' : ''}; the read errors and the page loads it again` });
        controller.error(new Error(`the module read got ${sent} of ${module.size} bytes`));
      } else controller.close();
      end(true);
    },
    cancel() { end(false); },
  });
}
// The page's 'module-compiled': the module's chunks that page's reads were given are no longer read. Only its own reads are
// done (another page may still compile from the same chunks); the page read its own build's module, so any build's state with
// this URL is looked at, and only reads by this page count
function moduleCompiled(url, client) {
  if (!client) return;
  for (const module of [...moduleReads.values()]) {
    if (module.url !== url) continue;
    for (const reader of module.readers.slice()) if (reader.client === client) readerDone(module, reader);
  }
}
function readerDone(module, reader) {
  if (reader.done) return;
  reader.done = true;
  if (!moduleHeld(module)) {
    for (const buffer of module.detach.splice(0)) {
      try { buffer.transfer(0); } catch (e) { /* left to the GC */ }
    }
  }
  if (module.drop) module.drop();
  moduleRetire(module);
}
// The fill's writes are over (or it failed): no early switch is left to make, so the pieces' Blobs are let go. After writes
// that succeeded (stored: the pieces and the index are in, the sha1 matched), a read still open keeps them: the switch waited for
// it (moduleEarly), and its end makes it then, so the downloaded chunks go as soon as no read needs them instead of at the later
// switch to the stored copy's disk-backed Blob (moduleStream: end). After a failure they go at once: the stored pieces are
// deleted, and a Blob of a deleted entry can be unreadable
function moduleSettle(module, stored = false) {
  module.settled = true;
  if (!stored || !module.open) {
    module.pieces = null;
    module.early = null;
  }
  moduleRetire(module);
}
// The module's state goes once nothing can use it: its writes are over, and no read of it is open or waits for its page
function moduleRetire(module) {
  module.readers = module.readers.filter((reader) => !reader.done);
  if (!module.settled || module.open || module.readers.length) return;
  if (moduleReads.get(module.key) === module) moduleReads.delete(module.key);
}

// A load an earlier visit cut off resumes with a Range request from resumeAt. When the container has a usable staged tail that
// this worker holds (loaded ahead, or arriving within PIECE_STALL_MS), the request stops before the tail and the tail's bytes
// follow it, so the tail does not cross the link twice; else the range runs to the end of the file, as before
const resumeSkipped = new Set();   // the files whose kept pieces one load passed over for the whole .br (see fill)
const sentBrotli = new Map();   // key -> whether the host sent that file's whole load with Brotli (see fill; <key>&brotli: it did)
async function resumeFetch(url, entry, resumeAt) {
  // (by the versioned URL, the one the whole-file load asks for: the rest is asked of the listed build, not of the bare URL)
  const range = (to) => fetch(url + '?v=' + entry.sha1, signalled(url + '?v=' + entry.sha1, { cache: 'no-store', headers: { Range: 'bytes=' + resumeAt + '-' + to } }));
  if (!entry.tail || piecedLayoutProblem(entry) !== null || resumeAt >= entry.tail.offset) return range('');
  const tail = await Promise.race([loadPiece(url, entry, 'tail'), new Promise((resolve) => setTimeout(() => resolve(null), PIECE_STALL_MS))]);
  if (!tail || tail.offset !== entry.tail.offset || tail.offset + tail.bytes.byteLength !== entry.size) return range('');
  const response = await range(String(tail.offset - 1));
  if (response.status !== 206 || !response.body) return response;   // fill() treats anything but a 206 as a failed resume
  const reader = response.body.getReader();
  let tailSent = false;
  return new Response(new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (!done) { controller.enqueue(value); return; }
      if (!tailSent) { tailSent = true; controller.enqueue(tail.bytes.slice()); }
      controller.close();
    },
    cancel(reason) { return reader.cancel(reason); },
  }), { status: 206, headers: response.headers });
}

// Fetch the whole file once into the cache; resolves to the cached Response (or null on failure)
// (page: the window client id the load is for, '' or none when unknown; a stopped page's call starts no load, stopLoads)
function fill(url, entry, page) {
  const key = url + '?v=' + entry.sha1;
  const running = pending.get(key);
  if (running && !loadAborted(running.load)) { interest(key, page); return running; }
  // (a load a stop aborted is not joined: a page that did not stop loads the file again once that load, its writes and its
  // deletions are over)
  const prior = loads.get(key);
  // (an aborted one, or one whose download is over and whose writes are not, with no copy in memory to answer from)
  const settling = !!(prior && prior.settled && !prior.done) && (loadAborted(prior) || (!running && !blobs.has(key)));
  if (settling) return stoppedPages.has(page) ? Promise.resolve(null) : prior.settled.then(() => fill(url, entry, page));
  if (running) return stoppedPages.has(page) ? Promise.resolve(null) : running.then(() => fill(url, entry, page), () => fill(url, entry, page));
  // (a 6.2 MB .ucas body crossed the wire twice): a file whose load has ended is in memory before
  // its Cache Storage write lands; a read that passed the handler's in-memory check while the load ran, and calls fill() after
  // it ended, found no pending load and no stored copy and loaded the whole file again. The ended load's copy answers it
  const loaded = blobs.get(key);
  if (loaded && !(loaded.unstored && !stoppedPages.has(page))) {
    if (loads.has(key)) interest(key, page);   // (a load still writing the file is this page's too: no other page's stop aborts it)
    return Promise.resolve(loaded.memory ? new Response(null) : new Response(loaded, { headers: headers(typeOf(url), { 'Content-Length': String(loaded.size) }) }));
  }
  if (page && stoppedPages.has(page)) return Promise.resolve(null);   // (stopLoads)
  const load = interest(key, page);
  const stopped = () => loadAborted(load);
  let started = null;
  starting.set(key, new Promise((resolve) => { started = resolve; }));
  const job = (async () => {
    const cache = await openStore();
    const lookup = await mayBeStored(key);
    const hit = lookup ? await cachedResponse(cache, key) : null;
    if (hit) {
      report(url, entry.size, true);
      // keep the stored copy's (disk-backed) Blob, so the engine's first read of the file does not
      // look its pieces up again (pakchunk0's 27 matches) during engine_preinit; the prefetch of a warm visit makes it here
      if (!blobs.has(key)) {
        try { const disk = hit instanceof Blob ? hit : await hit.blob(); if (!blobs.has(key)) blobs.set(key, disk); return new Response(disk); } catch (e) { return null; }
      }
      return new Response(blobs.get(key));
    }
    // the pieces an earlier visit stored are kept, and only the rest is fetched (raw bytes, by range)
    const fetchStarted = performance.now();
    let kept = entry.parts || !entry.size || !lookup ? [] : await storedPieces(cache, key);
    // A resume is a Range request, which serve.py and most hosts answer without Content-Encoding: the rest crosses the link
    // as identity bytes. It goes ahead only when those are fewer than the whole file's Brotli (the list's br); else the .br
    // loads again from byte 0, over the kept pieces (UE-411927: a Lyra-size module resumed at 72 MB took 64.1 MB of identity
    // bytes where its whole .br is 25.6 MB)
    // (once per file: a .br load that is cut off again resumes from its kept pieces, so a link that keeps breaking at the same
    // point still moves the stored prefix forward. Only for a file whose whole load the host is known to send with Brotli (seen
    // in a same-origin answer's Content-Encoding): one sent without it, or whose encoding a cross-origin answer hides, resumes,
    // since its whole file may be identity bytes too. Not for a file staged in pieces (entry.body: its whole load is the staged
    // pieces, not the .br). Both facts are kept beside the pieces (<key>&skipped, <key>&brotli), written before the load goes
    // on, so a worker restart between the visits keeps them)
    const marked = async (mark) => !!(await cache.match(key + mark).catch(() => null));
    const skippedBefore = kept.length > 0 && (resumeSkipped.has(key) || await marked('&skipped'));
    const brotliHost = kept.length > 0 && (sentBrotli.get(key) === true || (sentBrotli.get(key) !== false && await marked('&brotli')));
    let skipping = false;   // this load passes over the kept pieces: recorded (&skipped) once its .br brings its first bytes
    // (not for a container with a staged tail either: a resume stops before its held tail, so the rest is not all identity bytes)
    if (kept.length && entry.br > 0 && !entry.body && !entry.tail && brotliHost && entry.size - kept.length * CACHE_PART_BYTES >= entry.br && !skippedBefore) {
      skipping = true;
      post({ type: 'log', text: `SW RESUME_SKIPPED ${url.split('/').pop()}: the rest after ${kept.length} kept pieces is ` +
        `${entry.size - kept.length * CACHE_PART_BYTES} identity bytes, the whole .br ${entry.br}: loading the .br from 0` });
      kept = [];
    }
    const resumeAt = kept.length * CACHE_PART_BYTES;
    const resuming = resumeAt > 0 && resumeAt < entry.size;
    let response = null;
    try {
      response = resuming ? await resumeFetch(url, entry, resumeAt) : await fetchWhole(key, entry, url);
    } catch (e) {
      if (stopped()) throw e;   // a stop's abort is no failure of the file (the catch below)
      problem(key, `${e} (no response: the host or the connection is gone)`, true);
      return null;
    }
    if (!response.ok || (resuming && response.status !== 206)) {
      problem(key, 'HTTP ' + response.status, false,
        // (a resume starts inside the list's size: its 416 is a host copy cut short there, as rangeRefused has it)
        response.status >= 400 ? { url, status: response.status, expected: entry.size } : null);
      return null;
    }
    // (a successful answer with no body is a failed load too: its reads, the module's streamed one included, go to the network)
    if (!response.body) { problem(key, 'HTTP ' + response.status + ' with no body'); return null; }
    if (resuming) post({ type: 'log', text: 'SW RESUME ' + url.split('/').pop() + ' at ' + resumeAt + ' (' + kept.length + ' pieces kept)' });
    // what the host sends this file's whole load as, when the list gives it a .br size: Brotli or not (a same-origin answer's
    // Content-Encoding; a cross-origin one does not show it, and says nothing)
    else if (entry.br > 0 && !entry.parts && !entry.body) {
      const encoding = response.headers.get('Content-Encoding');
      const brotli = encoding ? /\bbr\b/i.test(encoding) : response.type === 'basic' ? false : null;
      if (brotli !== null) sentBrotli.set(key, brotli);
      if (brotli === true) await cache.put(key + '&brotli', new Response('')).catch(() => {});
      else if (brotli === false) await cache.delete(key + '&brotli').catch(() => {});
    }
    // the body is read once, in pieces (the page's progress bar), into chunks that answer reads as soon as the download
    // ends (memoryFile); the cache write takes its pieces from the same chunks alongside (queuedPut).
    // (Measured: reads answered only after the cache write put the runtime 0.34 s and pakchunk0's mount 0.53 s later.) When
    // the writes are done, reads move to the stored file's disk-backed Blob and the chunks can be collected
    // (a warm visit downloaded 209.6 MB again: one cache.put of a large container had failed) the body is stored in CACHE_PART_BYTES pieces as
    // it arrives (one cache.put of a large container failed with NetworkError), plus a small index entry; a visit finds
    // the file only once every piece and the index are in (cachedResponse)
    const puts = load.puts = [];   // (its piece writes: the load settles after them)
    let pieceIndex = resuming ? kept.length : 0;
    let partChunks = [];
    let partBytes = 0;
    // the game's module (moduleReads): its pieces' Blobs (pieces), to read it from once every one is stored (moduleEarly). A
    // fill that resumes from pieces an earlier visit stored makes no early switch (pieces null): those pieces are only checked
    // with the rest (the SHA-1 and the index), and a failure deletes them, so reads stay on the download until the stored copy
    // is complete
    const module = isWasm(url) && (!entry.parts || biteGzip.streamable(key, entry)) ? { key, url, size: entry.size, open: 0, readers: [], detach: [], pieces: resuming || entry.parts ? null : kept.slice(),
      settled: false, drop: null, early: null } : null;
    let piecesStored = pieceIndex;
    let pieceCount = -1;   // known once the download has ended
    let held = null;       // what blobs holds for this file now (the download, the pieces' Blob, the stored copy)
    if (module) moduleReads.set(key, module);
    const moduleEarly = () => {
      if (!module || !module.pieces || pieceCount < 0 || piecesStored < pieceCount || module.open || !held || !held.memory || blobs.get(key) !== held) return;
      const pieces = new Blob(module.pieces);
      if (pieces.size !== held.size) return;
      module.pieces = null;
      const download = held;
      blobs.set(key, pieces);
      held = pieces;
      download.release();
      post({ type: 'log', text: `SW MODULE_RELEASED ${url.split('/').pop()}: reads from its ${pieceCount} stored pieces' Blobs until the stored copy is checked` });
    };
    if (module) module.early = moduleEarly;
    const flushPart = () => {
      if (!partBytes) return;
      const chunks = partChunks;
      const index = pieceIndex;
      // a module piece counts once its write has succeeded: that write read its Blob whole (a Blob made too fast can come out
      // unreadable, see queuedPut), and a failed one leaves the download as the read fallback
      puts.push(queuedPut(cache, key + '&part=' + index, () => {
        const body = new Blob(chunks);
        chunks.length = 0;
        if (module && module.pieces) module.pieces[index] = body;
        return body;
      }, load).then(() => {
        // the store index this worker read at its start learns the piece, so a load this worker starts again after a cut
        // sees the pieces it kept (resume or not: see above), as a new worker would
        indexStore().then((stored) => { if (stored) stored.pieces.add(key); }).catch(() => {});
        if (module) { ++piecesStored; moduleEarly(); }
      }));
      ++pieceIndex;
      partChunks = [];
      partBytes = 0;
    };
    const parts = [];
    let loaded = 0;
    for (const piece of resuming ? kept : []) {   // the kept pieces first: reads and the Blob see the file from byte 0
      parts.push(new Uint8Array(await piece.arrayBuffer()));
      loaded += piece.size;
    }
    let reported = 0;
    const progress = { parts, loaded, done: false, failed: false, wake: [], started: performance.now(), netBytes: 0 };
    // the page's whole read of the module while it downloads (the fetch handler)
    if (module) progress.stream = (client) => moduleStream(module, progress, client);
    // the game's code is hashed beside its download (isCode, hashAlong): its outcome (progress.got, progress.differs) is known soon
    // after its last byte, before the module's read ends; the file answers no read before it (blobs waits for it below)
    const hasher = isCode(url) && /^[0-9a-f]{40}$/i.test(entry.sha1 || '') ? new Sha1() : null;
    if (hasher) {
      progress.verdict = hashAlong(progress, hasher).then((sha1) => {
        if (sha1 === null) return;
        progress.got = { size: progress.loaded, sha1 };
        progress.differs = differs(progress.got, entry);
      });
    }
    const notify = () => { const wake = progress.wake; progress.wake = []; for (const f of wake) f(); };
    arriving.set(key, progress);
    started(progress);
    const reader = response.body.getReader();
    // a read that waited RANGE_WAIT_STALL_MS on this load with no byte arriving ends it: the load then fails as one that broke off
    // (its file and every later read go to the network), with no second copy of its bytes in flight
    progress.stop = () => { progress.stalled = true; reader.cancel().catch(() => {}); };
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (progress.stalled) throw new TypeError(`stalled: no byte for ${RANGE_WAIT_STALL_MS} ms`);
        if (done) break;
        if (skipping && value.byteLength) {
          skipping = false;
          resumeSkipped.add(key);
          await cache.put(key + '&skipped', new Response('')).catch(() => {});
        }
        parts.push(value);
        for (let at = 0; at < value.byteLength;) {   // exact piece boundaries
          const take = Math.min(value.byteLength - at, CACHE_PART_BYTES - partBytes);
          partChunks.push(value.subarray(at, at + take));
          partBytes += take;
          at += take;
          if (partBytes === CACHE_PART_BYTES) flushPart();
        }
        loaded += value.byteLength;
        progress.loaded = loaded;
        progress.lastByteAt = performance.now();
        notify();
        if (loaded - reported >= (1 << 20)) { reported = loaded; report(url, loaded, false); }
      }
    } catch (e) {
      progress.failed = true;
      Promise.all(puts).catch(() => {});   // (the piece writes this load queued end on their own; a stop drops those still waiting)
      // say where a whole-file load broke (one cold load in 16 on the live host, not reproduced with net logs). The counts
      // are decoded bytes (what the reader got, kept pieces included); the wire size is the response's own as the list
      // states it: the whole .br, or the identity bytes a resume asked for (UE-411927: "112386350 of 25622250" mixed them)
      const encoding = response.headers.get('Content-Encoding') || 'identity';
      const wire = encoding === 'br' && entry.br ? `the whole .br, ${entry.br} bytes` : `${entry.size - resumeAt} identity bytes${resuming ? ' from ' + resumeAt : ''}`;
      const error = new Error(`${e} after ${loaded} of ${entry.size} decoded bytes (on the wire: ${encoding}, ${wire}; ` +
        `${Math.round(performance.now() - fetchStarted)} ms in, ${pending.size} loads in flight)`);
      error.network = !(e && e.http);   // (a staged file's fallback that the host refused is no network break)
      throw error;
    } finally {
      // a broken or short download is failed before its readers wake (the module's read then errors, moduleStream), so the
      // page's next load of it, and any read that comes after, goes to the network. A whole code body that differs from the
      // list (size or sha1) is not failed: its readers' reads error (moduleStream) or wait, and it is fetched once more below
      if (!stopped() && (progress.failed || (!hasher && entry.size && loaded !== entry.size))) failed.add(key);
      progress.done = true;
      arriving.delete(key);
      notify();
    }
    report(url, loaded, false);
    flushPart();
    const count = pieceIndex;
    // no whole-file Blob of the download (it doubled the Blob bytes, and the 41 MB global shader
    // archive's came back unreadable on cold desktop visits: CACHE_PUT_FAILED, then READ_FAILED on the engine's first read);
    // reads use the chunks until the stored copy's disk-backed Blob replaces them
    if (progress.verdict) await progress.verdict;   // the code's hash (its download's chunks stay whole until then)
    const blob = memoryFile(parts, loaded, module);
    pieceCount = pieceIndex;
    let verifiedPieces = null;
    const writing = Promise.all(puts).then(async () => {
      // checked on the stored pieces (disk-backed Blobs, read asynchronously), not on a copy of the download made on this
      // worker's thread, which held up the engine's reads (about 0.6 GB copied during engine_preinit)
      const stored = [];
      let storedSha1 = null;   // a data file's body, for a mismatch message (sha1 or size)
      for (let i = 0; i < count; i++) {
        const piece = await cache.match(key + '&part=' + i);
        if (!piece) throw new Error('piece ' + i + ' of ' + count + ' is not stored');
        stored.push(await piece.blob());
      }
      // a code file was hashed as it arrived: its stored pieces are only read back (a piece that came out unreadable fails here)
      if (hasher) {
        if (progress.differs) throw new Error('sha1 differs from the list (' + entry.sha1 + ')');
        for (const piece of stored) await piece.arrayBuffer();
      } else {
        const got = storedSha1 = await sha1Of(stored, entry.sha1);
        if (got !== null && got !== entry.sha1.toLowerCase()) throw Object.assign(new Error('sha1 differs from the list (' + entry.sha1 + ')'), { got });
      }
      if (stopped()) throw new Error('stopped: not stored (stopLoads)');
      await cache.put(key + '&parts', new Response(JSON.stringify({ parts: count, size: loaded })));
      if (stopped()) { await cache.delete(key + '&parts'); throw new Error('stopped: not stored (stopLoads)'); }   // (a stop during it)
      if (biteGzip.ios) verifiedPieces = stored;
      return storedSha1;
    });
    // a read's fetch event holds these writes too (holdFor in the fetch handler)
    const settled = writing.catch(() => {}).finally(() => { if (writes.get(key) === settled) writes.delete(key); });
    writes.set(key, settled);
    // a code body that differs is never read from (its pieces are deleted once written) and is fetched once more
    if (progress.differs) {
      writing.catch(() => {}).finally(() => deleteCached(cache, key)).catch(() => {});
      if (module) moduleSettle(module);
      blob.release();
      refetchOwners.set(progress.got, load);   // (its second fetch is this load's: fetchHashed)
      return refetchCode(key, url, entry, progress.got);
    }
    if (entry.size && blob.size !== entry.size) {
      // a data file: its reads go to the network (problem), and every page is told once, with the body's sha1 once its stored
      // pieces are hashed
      writing.then((sha1) => sha1 || null, (e) => (e && e.got) || null).then((sha1) => mismatch(key, 'data', url, entry, { size: blob.size, sha1 }));
      writing.catch(() => {}).finally(() => deleteCached(cache, key)).catch(() => {});
      problem(key, `size ${blob.size}, the list says ${entry.size} (Content-Encoding ${response.headers.get('Content-Encoding')})`, false,
        blob.size < entry.size ? { url, status: response.status, expected: entry.size, got: blob.size } : null);
      // the module's whole body (not of staged pieces or parts) shorter than the list: the host's file is cut short, and the page's
      // read of it was this load's stream (moduleStream), which saw no other answer, so the pages are told here. Another file's
      // short fill is told by its reads, which go to the network (fileAnswered)
      // (no page is told from the fill: the page's retry of the module reads it from the network, whose answer is the report,
      // fileAnswered, so a fill cut short that the retry then gets whole names nothing)
      return null;
    }
    blobs.set(key, blob);
    held = blob;
    // the module's whole body, its sha1 checked, came through the HTTP cache (fetchWhole): fillHttpCache asks whether it was kept
    if (!resuming && viaHttpCache(url, entry)) httpLoaded.set(key, Number(response.headers.get('Content-Length')) || entry.br || entry.size || 0);
    moduleEarly();
    const stored = new Response(null);   // reads take the file from blobs
    writing.then(async () => {
      if (module) moduleSettle(module, true);
      indexStored(key, true);
      post({ type: 'log', text: `SW STORED ${url} ${blob.size}` });
      // Reads move to the stored file's disk-backed Blob only once it is there whole; any trouble keeps the in-memory one
      try {
        const disk = verifiedPieces ? null : await cachedResponse(cache, key);
        const diskBlob = verifiedPieces ? await biteGzip.storedBlob(cache, key, verifiedPieces)
          : disk instanceof Blob ? disk : disk ? await disk.blob() : null;
        const switchCopy = module && verifiedPieces ? work => work() : afterWrites;
        verifiedPieces = null;
        if (diskBlob && diskBlob.size === blob.size) switchCopy(() => { if (blobs.get(key) === held) { blobs.set(key, diskBlob); held = diskBlob; blob.release(); } });
      } catch (e) { post({ type: 'log', text: 'SW STORED_UNREADABLE ' + key + ': ' + e + ' (reads stay on the downloaded copy)' }); }
      // older versions go through prune(), which keeps what the current list and every live page's build name
      // (a fill of an older build finishing after a newer one no longer deletes the newer file)
      prune(await manifest()).catch(() => {});
    // a piece that could not be stored (quota, NotReadableError) leaves no index entry, so the next visit downloads the file
    // again. (3 of 20 runs: an IoStore read error right after CACHE_PUT_FAILED): reads had moved to the stored
    // copy's Blob, whose pieces this catch then deleted. Now reads stay on (or go back to) the downloaded copy, and a read that
    // cannot be served from it goes to the network (slice)
    }).catch((e) => {
      // a stop during the writes is no failure: the download is let go (only stopped pages wanted it) and the pieces stored stay
      // for a later visit to resume (no index entry, so none is read)
      if (stopped()) {
        if (module) moduleSettle(module);
        if (blobs.get(key) === held) blobs.delete(key);
        blob.release();
        post({ type: 'log', text: `SW STOPPED ${url.split('/').pop()}: its cache writes were cut off` });
        return;
      }
      errors.push(key + ': cache.put ' + e);
      post({ type: 'log', text: 'SW CACHE_PUT_FAILED ' + key + ' ' + blob.size + ': ' + e });
      if (module) moduleSettle(module);
      // later reads go to the network; the rejected download is let go, and every page is told once (a data file: a code file
      // that differs never gets here)
      if (/sha1 differs/.test(String(e))) {
        failed.add(key); blobs.delete(key); blob.release();
        if (e.got) mismatch(key, 'data', url, entry, { size: blob.size, sha1: e.got });
      }
      else blobs.set(key, held || blob);   // the downloaded copy, or the module's stored pieces' Blobs (moduleEarly)
      // no room (quota, or Chrome's "Unexpected internal error" on a large store): files not cached yet go to the network
      const notReadable = /NotReadable/i.test(String(e)) && ++notReadableFailures >= 2;
      if ((/quota|QuotaExceeded|internal error/i.test(String(e)) || notReadable) && !storeBroken) {
        storeBroken = true;
        post({ type: 'log', text: 'SW STORE_BROKEN after ' + String(e).slice(0, 120) + ': files not cached yet are read from the network' });
      }
      deleteCached(cache, key).catch(() => {});
    });
    return stored;
  })().catch((e) => {
    // a load a stop aborted is not failed: a page that did not stop loads the file again (stopLoads)
    if (stopped()) { post({ type: 'log', text: `SW STOPPED ${url.split('/').pop()}: its load was aborted` }); return null; }
    problem(key, String(e), !!(e && e.network));
    return null;
  }).finally(() => {
    if (loadEnds.has(key)) { endLoad(key); loadEnds.delete(key); }   // no read waits on a piece of a load that has ended
    // the container's staged pieces served this load only: their buffers go with it (reads now take the loaded or stored file)
    for (const piece of [...tails.keys()]) if (piece.startsWith(key + '#')) tails.delete(piece);
    if (pending.get(key) === job) { pending.delete(key); starting.delete(key); }
    started(null);
    // the module's state lives while its download is held or read (moduleCompiled may still come); a failed load keeps it
    // only for its reads (this build's: another build's state is its own)
    const module = moduleReads.get(key);
    if (module && !blobs.has(key)) moduleSettle(module);
  });
  job.load = load;
  // the load has settled once its job, its cache writes and the deletions they start are over (one turn after the writes: a failed
  // write's deletion starts just after it), and it leaves the registry then
  load.settled = job.catch(() => null).then(() => Promise.all((load.puts || []).map((put) => put.catch(() => {}))))
    .then(() => writes.get(key)).then(() => new Promise((turn) => setTimeout(turn, 0)))
    .then(() => deleting.get(key)).catch(() => {}).then(() => { load.done = true; if (loads.get(key) === load) loads.delete(key); });
  pending.set(key, job);
  return job;
}

// a range read of a file still arriving, answered once its last byte is in; null when the download ends first (the read
// then takes the whole file's Blob)
// a range goes to the network only while the whole-file load is more than RANGE_NET_MIN_S from
// done at its current rate, and only up to RANGE_NET_MAX_BYTES of raw bytes per file (each such byte is fetched twice)
const RANGE_NET_MIN_S = 0.5;
const RANGE_NET_MAX_BYTES = Infinity;   // a 32 MiB cap cost 9.2 s at 50 Mbit (reads waited for the fill again)
// ...and never for a file of RANGE_WAIT_BYTES or less: the fetch backend's first read of a file is its first two 1 MiB chunks
// (WasmIoWorker.cpp FirstFetch, Range: bytes=0-2097151), which for such a file is half of it or more, raw, while its whole-file
// load (Brotli) brings those bytes in fewer bytes on the wire. In a load's first 0.2 s its rate is not known, so the time rule
// above sent every such read to the network: each project shader archive of a deferred cold load came twice (UE-411929).
// Only a file loaded as one stream from byte 0: a container staged in pieces (head, body, tail) keeps the rules above
const RANGE_WAIT_BYTES = 4 * 1024 * 1024;
// a read waiting on a load that has brought no byte for RANGE_WAIT_STALL_MS (since its last byte, or its start: a stalled
// connection) goes to the network, and so does every later read of it while it stays quiet; a load that breaks off (a cut-off
// connection) wakes its reads at once, which then read the file from the network
const RANGE_WAIT_STALL_MS = 1000;
function worthNetwork(progress, entry, range) {
  const match = /^bytes=(\d+)-(\d*)$/.exec(range || '');
  if (!match || !entry.size || (entry.size <= RANGE_WAIT_BYTES && !entry.head && !entry.body && !entry.tail)) return false;
  const last = match[2] === '' ? entry.size - 1 : Math.min(Number(match[2]), entry.size - 1);
  const bytes = last - Number(match[1]) + 1;
  if (progress.netBytes + bytes > RANGE_NET_MAX_BYTES) return false;
  const seconds = (performance.now() - progress.started) / 1000;
  const rate = seconds > 0.2 ? progress.loaded / seconds : 0;   // bytes per second of the fill (decoded)
  if (rate > 0 && (last + 1 - progress.loaded) / rate < RANGE_NET_MIN_S) return false;
  progress.netBytes += bytes;
  return true;
}

// true when the bytes of this range are already in (no wait)
function arrivedBy(progress, entry, range) {
  const match = /^bytes=(\d+)-(\d*)$/.exec(range || '');
  if (!match || !entry.size) return false;
  const last = match[2] === '' ? entry.size - 1 : Math.min(Number(match[2]), entry.size - 1);
  return progress.loaded > last;
}

// stallMs: 'stalled' once the load has brought no byte for that long (0: wait for as long as the load runs)
async function partial(progress, entry, range, url, stallMs = 0) {
  const match = /^bytes=(\d+)-(\d*)$/.exec(range || '');
  if (!match || !entry.size) return null;
  const first = Number(match[1]);
  const last = match[2] === '' ? entry.size - 1 : Math.min(Number(match[2]), entry.size - 1);
  if (first > last) return null;
  while (progress.loaded <= last && !progress.done) {
    const quiet = stallMs - (performance.now() - (progress.lastByteAt || progress.started));   // (a monotonic clock: a wall-clock change moves no stall)
    if (stallMs && quiet <= 0) return 'stalled';
    await new Promise((f) => {
      // a wait that times out takes its wake callback back out of the load's list (a stalled load keeps no callback per read)
      const wake = () => { clearTimeout(timer); f(); };
      const timer = stallMs ? setTimeout(() => { const i = progress.wake.indexOf(wake); if (i >= 0) progress.wake.splice(i, 1); f(); }, quiet) : 0;
      progress.wake.push(wake);
    });
  }
  if (progress.done) return null;
  // Only the pieces the range covers (a Blob of everything arrived would copy up to the whole file per read)
  const pieces = [];
  let offset = 0;
  for (const part of progress.parts) {
    const end = offset + part.byteLength;
    if (end > first && offset <= last) pieces.push(part.subarray(Math.max(0, first - offset), Math.min(part.byteLength, last + 1 - offset)));
    if (end > last) break;
    offset = end;
  }
  const bytes = new Blob(pieces);
  return new Response(bytes, { status: 206, headers: headers(typeOf(url), {
    'Content-Range': `bytes ${first}-${last}/${entry.size}`, 'Content-Length': String(last - first + 1) }) });
}

// A read is copied out of its Blob before it is answered (up to READ_CHECK_BYTES; the engine reads ranges of a few MiB), so a
// Blob that can no longer be read (a stored copy whose pieces went away, a NotReadableError) is caught here: the file is
// dropped from the cache and this read, and every later one, goes to the network instead of failing the engine's IoStore read
const READ_CHECK_BYTES = 64 * 1024 * 1024;
async function readable(key, blob, url, range) {
  if (blob.size > READ_CHECK_BYTES) return blob;
  try {
    return await blob.arrayBuffer();
  } catch (e) {
    blobs.delete(key);
    failed.add(key);
    errors.push(key + ': read ' + e);
    post({ type: 'log', text: 'SW READ_FAILED ' + key + ' ' + (range || 'whole') + ': ' + e + ' (from the network from now on)' });
    openStore().then((c) => deleteCached(c, key)).catch(() => {});
    return null;
  }
}
async function slice(key, response, range, url, client) {
  let blob = blobs.get(key);
  if (!blob) {
    try { blob = response instanceof Blob ? response : response.body ? await response.blob() : null; } catch (e) { blob = null; }
    if (!blob) { failed.add(key); return toNetwork(key, range); }
    blobs.set(key, blob);
  }
  const match = /^bytes=(\d*)-(\d*)$/.exec(range || '');
  if (blob.memory) {
    if (!match) return new Response(blob.stream(client), { status: 200, headers: headers(typeOf(url), { 'Content-Length': String(blob.size) }) });
    const first = match[1] === '' ? Math.max(0, blob.size - Number(match[2])) : Number(match[1]);
    const last = match[1] === '' || match[2] === '' ? blob.size - 1 : Math.min(Number(match[2]), blob.size - 1);
    if (first > last || first >= blob.size) {
      return new Response(null, { status: 416, headers: headers(typeOf(url), { 'Content-Range': `bytes */${blob.size}` }) });
    }
    return new Response(blob.copy(first, last), { status: 206, headers: headers(typeOf(url), {
      'Content-Range': `bytes ${first}-${last}/${blob.size}`, 'Content-Length': String(last - first + 1) }) });
  }
  if (!match) {
    const whole = await readable(key, blob, url, range);
    if (!whole) return toNetwork(key, range);
    return new Response(whole, { status: 200, headers: headers(typeOf(url), { 'Content-Length': String(blob.size) }) });
  }
  let first = match[1] === '' ? Math.max(0, blob.size - Number(match[2])) : Number(match[1]);
  let last = match[1] === '' || match[2] === '' ? blob.size - 1 : Math.min(Number(match[2]), blob.size - 1);
  if (first > last || first >= blob.size) {
    return new Response(null, { status: 416, headers: headers(typeOf(url), { 'Content-Range': `bytes */${blob.size}` }) });
  }
  // a read was copied out of the stored Blob on this worker's thread before it was
  // answered (readable), and every engine read waited for that copy (warm Lyra: 251 reads in engine_preinit, median 8.5 ms,
  // the worker's thread 0.56 s busy). The Blob slice is the answer now, so the browser hands the bytes to the reader without
  // this thread; the check that a stored copy is still readable is made once per CACHE_PART_BYTES piece instead (a 1-byte read)
  if (!(await piecesReadable(key, blob, first, last, url, range))) return toNetwork(key, range);
  return new Response(blob.slice(first, last + 1), { status: 206, headers: headers(typeOf(url), {
    'Content-Range': `bytes ${first}-${last}/${blob.size}`, 'Content-Length': String(last - first + 1) }) });
}
// key -> the pieces of its stored copy one read has already come from (a piece that went away fails its first read)
const piecesRead = new Map();
async function piecesReadable(key, blob, first, last, url, range) {
  let seen = piecesRead.get(key);
  if (!seen || seen.blob !== blob) piecesRead.set(key, seen = { blob, pieces: new Set() });
  for (let piece = Math.floor(first / CACHE_PART_BYTES); piece <= Math.floor(last / CACHE_PART_BYTES); piece++) {
    if (seen.pieces.has(piece)) continue;
    const at = piece * CACHE_PART_BYTES;
    if (!(await readable(key, blob.slice(at, Math.min(at + 1, blob.size)), url, range))) return false;
    seen.pieces.add(piece);
  }
  return true;
}

// A whole-file load a read starts outlives that read's answer (a range from the arrived bytes or the network), so the read's
// event holds the worker until the load is in: a browser stops a worker no event holds, which breaks the load in flight, and
// the next worker loads the file again
const holdFor = (event, job) => { try { event.waitUntil(job); } catch (e) { /* the event has ended: nothing to hold */ } return job; };
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' && request.method !== 'HEAD') return;
  // the page asks the HTTP cache itself (only-if-cached: its copy of the game's module, for the browser's compiled-code cache).
  // Told apart without reading request.cache: only-if-cached needs mode 'same-origin', and that probe is the page's only
  // fetch() in that mode (a Worker's script loads in it too, with destination 'worker'). Reading request.cache of that
  // request crashed Chrome's renderer (exit code 133) when the page's cache was disabled through CDP
  // (Network.setCacheDisabled: Playwright, HAR recording) (UE-410982)
  if (request.mode === 'same-origin' && request.destination === '') return;
  // the page's session stream (serve.py --exit-after-session) goes straight to the network: it never ends, so it must not be
  // read or wrapped here
  if (request.url.split('?')[0].endsWith('/__ue/session')) return;
  if (request.url.endsWith('/__sw')) {
    event.respondWith(manifest().then(async (m) => {
      let storage = null;
      try { storage = await self.navigator.storage.estimate(); } catch (e) { storage = null; }
      return new Response(JSON.stringify({ version: SW_VERSION, cache: CACHE, killed, storageLow, lateReleased, storage, errors,
        failed: [...failed], mismatches: [...mismatches.values()], pieces: tails.size, files: m.size, keys: [...m.keys()].slice(0, 30) }), { headers: { 'Content-Type': 'application/json' } });
    }));
    return;
  }
  if (request.mode === 'navigate') {   // a new page load reads the current file list
    manifestPromise = null;
    // ... and loads again what the network broke for an earlier page (before any of its reads comes in)
    retryBroken();
    // the new list now, and with it a prune of what no open page's build names any more
    const listing = manifest().catch(() => {});
    if (event.waitUntil) event.waitUntil(listing);
    if (ISOLATE && isGamePage(request.url)) event.respondWith(fetch(request).then((r) => isolated(r, request)));
    return;
  }
  // The fetch backend asks for <directory>//<name>: collapse repeated slashes in the path before the lookup
  const url = request.url.split('?')[0].split('#')[0].replace(/([^:\/])\/{2,}/g, '$1/');
  let listed = null;
  // (when the read came in: whether its page had stopped by then is asked of the page the read is tracked as, stoppedBefore below;
  // a read under way when its page stops is one the page aborted)
  const arrivedSeq = ++eventSeq;
  event.respondWith((async () => {
    const map = await manifestFor(event.clientId);
    const entry = listed = killed ? null : map.get(url);
    if (!entry) return fetch(request).then((r) => isolated(r, request));
    // The fetch backend's size probe (HEAD, Range: bytes=0-) is answered from the list, so a host's precompressed
    // .br can never report a compressed length
    if (request.method === 'HEAD') {
      return new Response(null, { status: 200, headers: headers(typeOf(url), { 'Content-Length': String(entry.size) }) });
    }
    const range = request.headers.get('Range');
    // (an open that fails because the data cache went off meanwhile (openStore) reads from the network, as an unlisted file
    // does; any other failed open fails the read, as before: a listed code file is never handed over unchecked)
    const cache = await openCache().catch((e) => { if (killed) return null; throw e; });
    if (!cache) { listed = null; return fetch(request).then((r) => isolated(r, request)); }
    const key = url + '?v=' + entry.sha1;
    // a read of a page that stopped starts no load and stores nothing (stopLoads): it joins a load under way, else it is read as
    // a file this worker does not store
    const page = pageOf(event.clientId);
    const stopped = () => stoppedPages.has(page);   // (asked at each step: the page may stop while its read waits)
    const stoppedBefore = !!page && stoppedSeq.has(page) && stoppedSeq.get(page) < arrivedSeq;   // (its page stopped before it came in)
    const storing = () => !stopped();
    const live = () => pending.has(key) && !loadAborted(pending.get(key).load);   // a load under way that no stop aborted
    // a code file that still differed from the list after its second fetch is refused; a data file that differed is read from
    // the network as before, and a page that has not heard of it yet is told (a reload in this worker's life)
    if (codeMismatch(key, entry)) return refuse(key, entry);
    if (mismatches.has(mismatchKey(key, entry.size))) tellMismatch(mismatchKey(key, entry.size));
    if (failed.has(key)) return toNetwork(key, range);
    // (not the copy of a load a stop aborted: the read waits for a fresh load, or is read as a file this worker does not store; nor,
    // for a page that has not stopped, a stopped page's unstored copy: fill starts the load that stores it)
    if (blobs.has(key) && !loadAborted(loads.get(key)) && !(blobs.get(key).unstored && !stopped())) {
      if (loads.has(key)) interest(key, page);   // (a load still writing the file is this page's too: no other page's stop aborts it)
      return slice(key, null, range, url, event.clientId);
    }
    // a file this worker is loading, or one Cache Storage has nothing of, is not looked up there (see indexStore)
    const hit = !pending.has(key) && await mayBeStored(key) ? await cachedResponse(cache, key) : null;
    if (hit) { report(url, entry.size, true); return slice(key, hit, range, url); }
    // a late chunk's range read before the level goes to the network. a whole read does not:
    // WasmFS's fetch backend reads a small file whole at its mount, and that plain GET went out on every load while this worker
    // loaded the same bytes again after the level; a whole read joins the file's one load. A late file is never split into parts
    // (PageContract.md; check_stage.py refuses it, the page stops on one), so its own URL serves the range
    if (isLate(entry) && !releasedPage(map) && !pending.has(key) && range) {
      if (!EARLY_LATE_FILL || !cacheable(url, entry) || stopped()) return rangeNetwork(cache, key, url, range, entry, storing);
      // (sw.js?late=early) this read starts the file's one load below, at low priority, and is answered as any read of a file
      // still arriving
      if (!lowPriority.has(key)) {
        lowPriority.add(key);
        post({ type: 'log', text: `SW LATE early fill ${url.split('/').pop()} (first read ${range})` });
      }
    }
    // Not cached yet: wait for the whole file. The game reads nearly all of each container before the level is ready
    // (58.7 of 60.6 MB of the main .ucas), so one Brotli load of the whole file is about a third of the bytes of
    // the reads
    // (a file whose load is under way, a tier prefetch's for one, joins that load: its bytes are being stored already and never
    // count against the room again)
    // a code file this worker can't store is still checked before any read gets its bytes (uncachedCode)
    // UE-414784: but not for a read under way when its page stopped. The page aborted it (wasm-loader.js stopLoads aborts the
    // page's own loads, then posts the stop), and this worker cannot see that abort (Chrome 158 does not abort FetchEvent.request
    // .signal), so the check downloaded the whole module for no reader: a stop that aborted the read's load before its first
    // bytes (no MODULE_FAILED: the read never joined the module's stream) sent it here. Such a read, or one whose check a stop
    // aborted, gets a network error and nothing is fetched for it; a read the stopped page makes later is checked as before
    const cutOff = () => {
      post({ type: 'log', text: `SW STOPPED ${url.split('/').pop()}: its read was cut off by its page's stop; not downloaded` });
      return Response.error();
    };
    const unstored = async () => {
      const prior = loads.get(key);
      if (loadAborted(prior) && prior.settled) await prior.settled;   // (so the code check's fetches are not the aborted load's)
      // (it may still join a check another page's read runs: that download goes on for that page anyway)
      if (stopped() && !stoppedBefore && isCode(url) && !blobs.has(key) && !(uncachedLoads.has(key) && !loadAborted(uncachedLoads.get(key)))) return cutOff();
      // (a read its page made after its stop waits as a reader that never stops: another page's stop does not abort its check)
      const checked = await uncachedCode(key, url, entry, stoppedBefore ? '' : page);
      if (checked === 'stopped') return cutOff();
      if (checked) {
        const held = blobs.get(key);
        const answer = await slice(key, null, range, url, event.clientId);
        // (a page that stopped leaves a copy in memory that is no stored file: a later page's load stores it, fill)
        if (stopped() && cacheable(url, entry) && held && blobs.get(key) === held) held.unstored = true;
        return answer;
      }
      if (codeMismatch(key, entry)) return refuse(key, entry);
      return toNetwork(key, range);
    };
    if (!cacheable(url, entry) || (stopped() && !live()) || (!pending.has(key) && !(await fits(entry.size)))) return unstored();
    // The event holds the worker until the whole-file load and its cache writes (pieces, sha1 check, index) are done
    const filling = fill(url, entry, page);
    holdFor(event, filling.then(() => writes.get(key)).catch(() => {}));
    // (an aborted load's pieces and stream answer no read: the read waits for its fill's answer)
    const fromTail = live() ? await tailRead(entry, range, url) : null;
    if (fromTail) return fromTail;
    const progress = live() ? arriving.get(key) || await starting.get(key) : null;
    // the module's whole read joins its download (moduleStream): the page compiles as the bytes arrive
    if (progress && !range && progress.stream && !progress.done) {
      return new Response(progress.stream(event.clientId), { status: 200, headers: headers(typeOf(url), { 'Content-Length': String(entry.size) }) });
    }
    if (progress && range && !entry.parts) {
      // a range not yet arrived goes to the network at once instead of waiting
      // for the whole-file load to reach it (engine_preinit waited 42 s at 50 Mbit); the whole file still fills behind it
      if (RANGES_TO_NETWORK && !arrivedBy(progress, entry, range) && worthNetwork(progress, entry, range)) {
        post({ type: 'log', text: 'SW RANGE_NET ' + url.split('/').pop() + ' ' + range });
        return rangeNetwork(cache, key, url, range, entry, storing);
      }
      const answer = await partial(progress, entry, range, url, RANGES_TO_NETWORK ? RANGE_WAIT_STALL_MS : 0);
      if (answer === 'stalled') {
        post({ type: 'log', text: `SW RANGE_STALL ${url.split('/').pop()} ${range}: its load brought no byte for ${RANGE_WAIT_STALL_MS} ms, ended; from the network` });
        if (progress.stop) progress.stop();
        return rangeNetwork(cache, key, url, range, entry, storing);
      }
      if (answer) return answer;
    }
    const filled = await filling;
    if (filled) return slice(key, filled, range, url, event.clientId);
    // (a stopped page's read whose load a stop aborted is read as a file this worker does not store)
    return codeMismatch(key, entry) ? refuse(key, entry) : stopped() ? unstored() : toNetwork(key, range);
  })().then((response) => {
    const told = fileAnswered(url, listed, response, event.clientId, request.headers.get('Range'));
    if (told) holdFor(event, told);   // the pages are told before the worker may stop
    return response;
  }));
});
