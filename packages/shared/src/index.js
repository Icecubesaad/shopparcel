const validProduct=p=>Boolean(p&&typeof p.name==='string'&&p.name.trim()&&Number.isInteger(p.price_cents)&&p.price_cents>0);
function lineTotal(price,quantity){if(!Number.isInteger(price)||price<0||!Number.isInteger(quantity)||quantity<1)throw new RangeError('Invalid price or quantity');return price*quantity}
module.exports={validProduct,lineTotal};
