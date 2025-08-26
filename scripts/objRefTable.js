const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.EightDir,
		C3.Behaviors.scrollto,
		C3.Behaviors.solid,
		C3.Behaviors.Sin,
		C3.Behaviors.Orbit,
		C3.Behaviors.Bullet,
		C3.Plugins.Text,
		C3.Plugins.Mouse,
		C3.Plugins.System.Cnds.EveryTick,
		C3.Plugins.Sprite.Acts.SetTowardPosition,
		C3.Plugins.Mouse.Exps.X,
		C3.Plugins.Mouse.Exps.Y,
		C3.Plugins.Mouse.Cnds.OnClick,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Plugins.System.Cnds.Every,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.RestartLayout
	];
};
self.C3_JsPropNameTable = [
	{"8Direções": 0},
	{CentrarEm: 0},
	{Jogador: 0},
	{Chave: 0},
	{Sólido: 0},
	{Solidos: 0},
	{Senóide: 0},
	{Órbita: 0},
	{Inimigo: 0},
	{Projétil: 0},
	{Tiros_jogador: 0},
	{Tiros_inimigo: 0},
	{Sprite: 0},
	{Fase2: 0},
	{pontos: 0},
	{Mouse: 0},
	{inimigos: 0},
	{chave_portal: 0},
	{destrava_chave: 0}
];

self.InstanceType = {
	Jogador: class extends self.ISpriteInstance {},
	Chave: class extends self.ISpriteInstance {},
	Solidos: class extends self.ISpriteInstance {},
	Inimigo: class extends self.ISpriteInstance {},
	Tiros_jogador: class extends self.ISpriteInstance {},
	Tiros_inimigo: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	Fase2: class extends self.ITextInstance {},
	pontos: class extends self.ITextInstance {},
	Mouse: class extends self.IInstance {}
}