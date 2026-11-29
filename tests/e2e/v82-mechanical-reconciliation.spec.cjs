const {test,expect}=require('@playwright/test');
const fixture=require('../fixtures/v82-approved-reconciliation.json');
const resolutions=require('../fixtures/v821-resolved-holds.json');
const site=process.env.PORTFOLIO_URL||'https://moizmalik0703.github.io/infinity-2d20-character-sheet/';
test.setTimeout(120000);
async function open(page){await page.goto(site,{waitUntil:'domcontentloaded'});await expect(page.locator('select[data-equipment-select="0"]')).toBeVisible();}
async function choose(page,kind,index,name){
  // Use real selection wherever the catalogue lists the item; reference-only or restricted
  // records are tested separately via the dataset and legacy save path.
  await page.locator('select[data-'+kind+'-select="'+index+'"]').selectOption(name);
}
test('V82 independent approved reconciliation fixture and all X records',async({page})=>{
  await open(page);
  const actual=await page.evaluate(()=>({build:window.INFINITY_BUILD,traits:DATA.traits,talents:DATA.talents,equipment:DATA.equipment,weapons:DATA.lists.weapons,items:DATA.lists.equipment}));
  expect(actual.build).toBe(fixture.build);
  expect(actual.equipment.length).toBe(fixture.expectedEquipment);
  expect(new Set(actual.equipment.map(x=>x.name)).size).toBe(actual.equipment.length);
  for(const [group,rows] of Object.entries(fixture.groups)){
    const ability=group==='traits'||group==='talents';
    const list=ability?actual[group]:actual.equipment;
    for(const row of rows){
      const entry=list.find(x=>x.name===row.name);
      expect(entry,row.name).toBeTruthy();
      expect(entry.v82Review.proposed,row.name).toBe(row.proposal);
      if(row.decision==='Hold'){
        const resolved=resolutions.rows.find(x=>x.name===row.name&&x.group===(ability?group:'equipment'));
        expect(resolved,row.name).toBeTruthy();
        expect(entry[ability?'effect':'mechanic'],row.name).toBe(resolved.effect);
        expect(entry.v82Review.status,row.name).toBe('Reconciled — custom house rule');
        if(resolved.config)expect(entry.v82Config,row.name).toEqual(resolved.config);
      }else if(!entry.v82Config){
        expect(entry[ability?'effect':'mechanic'],row.name).toBe(row.proposal);
      }
    }
  }
  for(const variant of fixture.variants){
    const item=actual.equipment.find(x=>x.name===variant.name);
    expect(item?.mechanic,variant.name).toBe(variant.mechanic);
    expect(item.mechanic,variant.name).not.toMatch(/\bX(?:\b|d20|d6)/);
    expect(item.v82Parent).toBe(variant.parent);
  }
  for(const row of fixture.configured){
    expect(actual.equipment.find(x=>x.name===row.name).v82Config).toEqual(row.config);
  }
  for(const name of fixture.attackSkills)expect(actual.equipment.find(x=>x.name===name).attackSkill,name).toBe('CC');
  for(const name of [...actual.weapons,...actual.items])expect(actual.equipment.some(x=>x.name===name),name).toBe(true);
});
test('legacy X item is unconfigured, rank selection survives XML and prints exact effect',async({page})=>{
  await open(page);
  await page.evaluate(()=>{const s=collectState();s.equipment=['Respirator X'];s.equipmentNotes=['Legacy filter'];delete s.v82GearConfigurations;applyState(s);});
  const sel=page.locator('[data-v82-config="equipment:0"] select');
  await expect(sel).toHaveValue('');
  await expect(page.locator('[data-equipment-rules="0"]')).toContainText('Unconfigured');
  await sel.selectOption('2');
  await expect(page.locator('[data-equipment-rules="0"]')).toContainText('Reduce Difficulty by 2');
  const xml=await page.evaluate(()=>characterStateToXml(collectState()));
  await page.evaluate(xml=>applyState(characterXmlToState(xml)),xml);
  await expect(sel).toHaveValue('2');
  await expect(page.locator('[data-equipment-note="0"]')).toHaveValue('Legacy filter');
  await page.evaluate(()=>buildPrintPortfolio());
  await expect(page.locator('#printPortfolio')).toContainText('Reduce Difficulty by 2');
  await choose(page,'equipment',0,'Respirator III');
  await expect(page.locator('[data-equipment-rules="0"]')).toContainText('Reduce Difficulty by 3');
});
test('configured attribute affects parent and child once, can be disabled, no main Focus',async({page})=>{
  await open(page);
  const rating=skill=>page.locator('[data-rating="'+skill+'"]').innerText().then(Number);
  const before=await rating('Agility'),acro=await rating('Acrobatics');
  await page.evaluate(()=>{const s=collectState();s.equipment=['Attribute Augmentation X (Cyber)'];applyState(s);});
  const sel=page.locator('[data-v82-config="equipment:0"] select');
  await sel.selectOption('Agility');
  expect(await rating('Agility')).toBe(before+1);
  expect(await rating('Acrobatics')).toBe(acro+1);
  await expect(page.locator('[data-focus="Agility"]')).toHaveCount(0);
  await sel.selectOption('Agility|disabled');
  expect(await rating('Agility')).toBe(before);
  await expect(page.locator('[data-equipment-rules="0"]')).toContainText('disabled');
});
test('legacy heritage weapon uses explicit Close Combat and preserves name',async({page})=>{
  await open(page);
  await page.evaluate(()=>{const s=collectState();s.weapons=['Bush Knife X'];applyState(s);});
  await expect(page.locator('[data-weapon-type="0"]')).toContainText('CC');
  await expect(page.locator('[data-weapon-select="0"]')).toHaveValue('Bush Knife X');
  await page.locator('[data-v82-config="weapon:0"] select').selectOption('1');
  await expect(page.locator('[data-weapon-rules="0"]')).toContainText('5d6');
  await expect(page.locator('[data-weapon-rules="0"]')).toContainText('+1d20');
});


test('V82.1 sparse legacy saves cannot inherit gear, notes or augmentation from another character',async({page})=>{
  await open(page);
  const baseline=await page.evaluate(()=>{const s=collectState();s.equipment=[];s.weapons=[];s.equipmentNotes=[];s.weaponNotes=[];delete s.v82GearConfigurations;applyState(s);return Number(document.querySelector('[data-rating="Agility"]').textContent);});
  await page.evaluate(()=>{const s=collectState();s.equipment=['','Attribute Augmentation X (Cyber)'];s.weapons=['','Bush Knife X'];s.equipmentNotes=['','Outgoing gear'];s.weaponNotes=['','Outgoing weapon'];applyState(s);});
  await page.locator('[data-v82-config="equipment:1"] select').selectOption('Agility');
  await page.locator('[data-v82-config="weapon:1"] select').selectOption('2');
  expect(Number(await page.locator('[data-rating="Agility"]').innerText())).toBe(baseline+1);
  await page.evaluate(()=>{const s=collectState();s.equipment=['Respirator X'];s.weapons=[];s.equipmentNotes=['Incoming gear'];s.weaponNotes=[];delete s.v82GearConfigurations;applyState(s);});
  await expect(page.locator('[data-equipment-select="1"]')).toHaveValue('');
  await expect(page.locator('[data-weapon-select="1"]')).toHaveValue('');
  await expect(page.locator('[data-equipment-note="1"]')).toHaveValue('');
  await expect(page.locator('[data-weapon-note="1"]')).toHaveValue('');
  await expect(page.locator('[data-v82-config="equipment:0"] select')).toHaveValue('');
  expect(Number(await page.locator('[data-rating="Agility"]').innerText())).toBe(baseline);
  expect(await page.evaluate(()=>collectState().v82GearConfigurations)).toEqual({});
});
test('V82.1 rejects stale or invalid configuration and does not stack duplicate attribute upgrades',async({page})=>{
  await open(page);
  const baseline=await page.evaluate(()=>Number(document.querySelector('[data-rating="Agility"]').textContent));
  await page.evaluate(()=>{const s=collectState();s.equipment=['Attribute Augmentation X (Cyber)','Attribute Augmentation X (Biografted)','Respirator X'];s.v82GearConfigurations={'equipment:0':{name:'Attribute Augmentation X (Cyber)',value:'Agility'},'equipment:1':{name:'Attribute Augmentation X (Biografted)',value:'Agility'},'equipment:2':{name:'Respirator X',value:'999'}};applyState(s);});
  expect(Number(await page.locator('[data-rating="Agility"]').innerText())).toBe(baseline+1);
  await expect(page.locator('[data-v82-config="equipment:2"] select')).toHaveValue('');
  await page.locator('[data-v82-config="equipment:0"] select').selectOption('Agility|disabled');
  expect(Number(await page.locator('[data-rating="Agility"]').innerText())).toBe(baseline+1);
  await page.locator('[data-v82-config="equipment:1"] select').selectOption('');
  expect(Number(await page.locator('[data-rating="Agility"]').innerText())).toBe(baseline);
});


test('V82.1 verified reference-only gear is not offered for new personal loadouts but legacy saves retain it',async({page})=>{
  await open(page);
  for(const name of ['Agora Suite','Karkata Remote']){
    expect(await page.evaluate(name=>DATA.equipment.find(x=>x.name===name).loadoutEligible,name)).toBe(false);
    expect(await page.locator('select[data-equipment-select="0"] option').evaluateAll((opts,name)=>opts.some(o=>o.value===name),name)).toBe(false);
    await page.evaluate(name=>{const s=collectState();s.equipment=[name];s.equipmentNotes=['Legacy reference'];applyState(s);},name);
    await expect(page.locator('[data-equipment-select="0"]')).toHaveValue(name);
    await expect(page.locator('[data-equipment-note="0"]')).toHaveValue('Legacy reference');
    await expect(page.locator('[data-equipment-rules="0"]')).toContainText(name==='Agora Suite'?'negotiation facility':'workshop/reference');
  }
});

test('V82.1 skeletal rank and ordinary Brawn augmentation use highest bonus and preserve legacy XML',async({page})=>{
  await open(page);
  await page.evaluate(()=>{const s=collectState();s.equipment=[];s.weapons=[];applyState(s);});
  const base=Number(await page.locator('[data-rating="Brawn"]').innerText());
  const athletics=Number(await page.locator('[data-rating="Athletics"]').innerText());
  await page.evaluate(()=>{const s=collectState();s.equipment=['Skeletal Reinforcement X','Attribute Augmentation X (Cyber)'];applyState(s);});
  await page.locator('[data-v82-config="equipment:0"] select').selectOption('3');
  await page.locator('[data-v82-config="equipment:1"] select').selectOption('Brawn');
  expect(Number(await page.locator('[data-rating="Brawn"]').innerText())).toBe(Math.min(20,base+3));
  expect(Number(await page.locator('[data-rating="Athletics"]').innerText())).toBe(athletics+Math.min(3,20-base));
  const xml=await page.evaluate(()=>characterStateToXml(collectState()));
  await page.evaluate(xml=>applyState(characterXmlToState(xml)),xml);
  await expect(page.locator('[data-v82-config="equipment:0"] select')).toHaveValue('3');
  await expect(page.locator('[data-focus="Brawn"]')).toHaveCount(0);
});
test('V82.1 all former holds have a mechanical or explicit reference disposition',async({page})=>{
  await open(page);
  const result=await page.evaluate(()=>({traits:DATA.traits,talents:DATA.talents,equipment:DATA.equipment}));
  for(const row of resolutions.rows){
    const record=result[row.group].find(x=>x.name===row.name);
    expect(record?.[row.group==='equipment'?'mechanic':'effect'],row.name).toBe(row.effect);
    expect(record?.v821Review?.classification,row.name).toBe(row.classification);
  }
  expect(resolutions.rows.length).toBe(128);
  for(const [group,items] of Object.entries(result))for(const item of items){
    expect(item[group==='equipment'?'mechanic':'effect'],item.name).toBeTruthy();
    expect(item[group==='equipment'?'mechanic':'effect'],item.name).not.toMatch(/^HOLD/);
  }
});


test('V82.1 legacy catalogue overlay preserves original text and all selectable gear has playable text',async({page})=>{
  await open(page);
  const legacy=require('../fixtures/v821-legacy-conversions.json');
  const d=await page.evaluate(()=>({equipment:DATA.equipment,weapons:DATA.lists.weapons,items:DATA.lists.equipment}));
  for(const row of legacy.records){
    const item=d.equipment.find(x=>x.name===row.name);
    expect(item?.mechanic,row.name).toBe(row.mechanic);
    expect(item?.v821LegacyReview?.original,row.name).toBe(row.original);
  }
  for(const name of [...d.weapons,...d.items]){
    const item=d.equipment.find(x=>x.name===name);
    expect(item,name).toBeTruthy();
    expect(item.loadoutEligible,name).not.toBe(false);
    expect(item.mechanic,name).not.toMatch(/^HOLD|§|\bX(?:d6|d20)\b/);
  }
  for(const name of legacy.restoredSelectable)expect([...d.weapons,...d.items],name).toContain(name);
  expect(new Set(d.weapons).size).toBe(d.weapons.length);
  expect(new Set(d.items).size).toBe(d.items.length);
});
