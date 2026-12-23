// Exercise the app with a lightweight DOM stub. Run with node test_counts.cjs
const assert=require('node:assert/strict')
const nodes={}
function element(){return {value:'',click(){},append(){},replaceChildren(){},insertAdjacentHTML(){},reset(){this.onreset()}}}
const document={getElementById:id=>nodes[id]??=element(),createElement:element}
class Option{}
const localStorage={getItem(){},setItem(k,v){this.data=v}}
let csv
const URL={createObjectURL(blob){csv=blob;return ''}, revokeObjectURL(){}}
eval(require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0])
nodes.demo.onclick()
assert.match(nodes.stats.textContent,/15 MCBs/)
nodes.download.onclick()
csv.text().then(s=>assert.match(s,/Building,,,MCBs,15/))
nodes.filter.value='1'
nodes.filter.onchange()
assert.match(nodes.summary.textContent,/MCBs × 9/)
document.getElementById('floor').value='1'
document.getElementById('flat').value='101'
nodes.survey.onsubmit({preventDefault(){}})
assert.match(nodes.msg.textContent,/already recorded/)
