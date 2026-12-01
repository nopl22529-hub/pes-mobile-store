export default function BallLogo({size=30}:{size?:number}){
 return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#f8fafc" stroke="#0f172a" strokeWidth="2"/><polygon points="24,16 31,21 28.5,29 19.5,29 17,21" fill="#0f172a"/><path d="M24 16V6M31 21l8-3M28.5 29l4 8M19.5 29l-4 8M17 21l-8-3" stroke="#0f172a" strokeWidth="2"/><circle cx="24" cy="24" r="21" fill="none" stroke="#f5c542" strokeWidth="1.4" strokeDasharray="4 5"/></svg>;
}
export function CoinIcon({size=14}:{size?:number}){
 return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="inline-block align-[-2px]"><circle cx="12" cy="12" r="10" fill="#f5c542" stroke="#b8860b" strokeWidth="2"/><text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7a5b00">C</text></svg>;
}
