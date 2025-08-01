const businessTerms = {
    'アジェンダ': '会議の議題・進行予定',
    'アサイン': '担当者を決める・割り当てる',
    'イニシアティブ': '主導権・率先して行動すること',
    'エビデンス': '証拠・根拠となる資料',
    'オーソライズ': '承認する・許可する',
    'KPI': '目標達成度を測る重要な指標',
    'コミット': '約束する・責任を持つ',
    'コンセンサス': 'みんなの合意・意見の一致',
    'スキーム': '計画・仕組み',
    'ステークホルダー': '関係者・利害関係者',
    'タスク': '作業・やるべきこと',
    'デッドライン': '締切・期限',
    'フィードバック': '意見・感想・改善点',
    'プライオリティ': '優先順位',
    'ベンチマーク': '比較の基準・目標値',
    'ボトルネック': '作業が遅れる原因・障害',
    'マイルストーン': '重要な節目・中間目標',
    'リスケ': '予定変更・スケジュール調整',
    'ASAP': 'できるだけ早く',
    'B to B': '企業間取引',
    'B to C': '企業と個人の取引',
    'CEO': '最高経営責任者・社長',
    'CFO': '最高財務責任者・経理部長',
    'CTO': '最高技術責任者・技術部長',
    'HR': '人事部・人事担当',
    'PR': '広報・宣伝活動',
    'ROI': '投資収益率・投資効果',
    'SLA': 'サービス品質保証・約束事項',
    'アポ': '約束・面会の予約',
    'イノベーション': '革新・新しいアイデア',
    'オペレーション': '運営・業務遂行',
    'キャパシティ': '能力・処理できる量',
    'クリエイティブ': '創造的・斬新なアイデア',
    'コスト': '費用・お金',
    'コンプライアンス': '法令遵守・ルールを守ること',
    'シナジー': '相乗効果・協力による効果',
    'ソリューション': '解決策・問題解決方法',
    'バジェット': '予算・使えるお金',
    'パフォーマンス': '成果・業績',
    'ブランディング': 'ブランド作り・イメージ戦略',
    'プロジェクト': '計画・事業',
    'マーケティング': '商品を売るための活動',
    'メンバー': 'チームの一員・参加者',
    'モチベーション': 'やる気・意欲',
    'リーダーシップ': '指導力・チームを導く力',
    'レポート': '報告書・報告すること',
    'ワークフロー': '作業の流れ・手順'
};

document.addEventListener('DOMContentLoaded', function() {
    const inputText = document.getElementById('inputText');
    const translateBtn = document.getElementById('translateBtn');
    const outputText = document.getElementById('outputText');
    const popularTerms = document.getElementById('popularTerms');

    translateBtn.addEventListener('click', translateText);
    inputText.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            translateText();
        }
    });

    function translateText() {
        const text = inputText.value.trim();
        if (!text) {
            outputText.textContent = '翻訳する文章を入力してください。';
            return;
        }

        let translatedText = text;
        const foundTerms = [];

        Object.keys(businessTerms).forEach(term => {
            const regex = new RegExp(term, 'g');
            if (translatedText.match(regex)) {
                foundTerms.push(term);
                translatedText = translatedText.replace(regex, `${term}（${businessTerms[term]}）`);
            }
        });

        if (foundTerms.length === 0) {
            outputText.innerHTML = `
                <div style="color: #666;">
                    ${text}<br><br>
                    <em>※ 翻訳できるビジネス用語が見つかりませんでした</em>
                </div>
            `;
        } else {
            outputText.innerHTML = `
                <div style="margin-bottom: 15px;">
                    ${translatedText}
                </div>
                <div style="font-size: 14px; color: #888; border-top: 1px solid #eee; padding-top: 10px;">
                    翻訳した用語: ${foundTerms.join(', ')}
                </div>
            `;
        }
    }

    function displayPopularTerms() {
        const popularTermsList = Object.keys(businessTerms).slice(0, 12);
        
        popularTerms.innerHTML = popularTermsList.map(term => `
            <div class="term-item" onclick="insertTerm('${term}')">
                <div class="term-original">${term}</div>
                <div class="term-translation">${businessTerms[term]}</div>
            </div>
        `).join('');
    }

    window.insertTerm = function(term) {
        const currentText = inputText.value;
        const newText = currentText ? `${currentText} ${term}` : term;
        inputText.value = newText;
        inputText.focus();
    };

    displayPopularTerms();
});