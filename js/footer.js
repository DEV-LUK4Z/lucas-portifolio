function update_footer_date(){
    const curret_date = new Date();
    const month = curret_date.toLocaleString('pt-br',{month: 'long'});
    const year = curret_date.getFullYear();

    document.getElementById('current-date').textContent = `${month.charAt(0).toUpperCase() + month.slice(1)} de ${year}`;
}

update_footer_date()
